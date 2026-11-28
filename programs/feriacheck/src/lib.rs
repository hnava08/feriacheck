use anchor_lang::prelude::*;

declare_id!("DZ4KvFVXq8eikPmHg2vhNYAUecWGck7vCKhipKcBTwX2");

pub const HOLD_SEED: &[u8] = b"hold";
pub const MAX_TITLE_LEN: usize = 64;
pub const MAX_DESCRIPTION_LEN: usize = 256;

/// Espacio de cuenta Hold (incluye discriminador Anchor de 8 bytes).
pub const HOLD_ACCOUNT_SPACE: usize = 8  // discriminator
    + 32 // seller
    + 32 // buyer
    + 4 + MAX_TITLE_LEN
    + 4 + MAX_DESCRIPTION_LEN
    + 8  // deposit_amount
    + 1  // status
    + 8  // created_at
    + 8  // hold_id
    + 1; // bump

#[program]
pub mod feriacheck {
    use super::*;

    /// Vendedor crea un apartado/seña. `deposit_amount` es solo registro (NO mueve SOL).
    pub fn create_hold(
        ctx: Context<CreateHold>,
        hold_id: u64,
        item_title: String,
        item_description: String,
        deposit_amount: u64,
    ) -> Result<()> {
        require!(
            !item_title.is_empty() && item_title.len() <= MAX_TITLE_LEN,
            FeriaCheckError::InvalidTitle
        );
        require!(
            item_description.len() <= MAX_DESCRIPTION_LEN,
            FeriaCheckError::InvalidDescription
        );
        require!(deposit_amount > 0, FeriaCheckError::InvalidDeposit);

        let hold = &mut ctx.accounts.hold;
        let clock = Clock::get()?;

        hold.seller = ctx.accounts.seller.key();
        hold.buyer = ctx.accounts.buyer.key();
        hold.item_title = item_title;
        hold.item_description = item_description;
        hold.deposit_amount = deposit_amount;
        hold.status = HoldStatus::Pending;
        hold.created_at = clock.unix_timestamp;
        hold.hold_id = hold_id;
        hold.bump = ctx.bumps.hold;

        emit!(HoldCreated {
            hold: hold.key(),
            seller: hold.seller,
            buyer: hold.buyer,
            hold_id,
            deposit_amount: hold.deposit_amount,
        });

        Ok(())
    }

    /// Comprador acepta la seña (solo si Pending).
    pub fn accept_hold(ctx: Context<AcceptHold>) -> Result<()> {
        let hold = &mut ctx.accounts.hold;
        require!(
            hold.status == HoldStatus::Pending,
            FeriaCheckError::InvalidStatus
        );
        require_keys_eq!(
            hold.buyer,
            ctx.accounts.buyer.key(),
            FeriaCheckError::UnauthorizedBuyer
        );

        hold.status = HoldStatus::Accepted;

        emit!(HoldAccepted {
            hold: hold.key(),
            buyer: hold.buyer,
            hold_id: hold.hold_id,
        });

        Ok(())
    }

    /// Vendedor cierra como entregado (solo si Accepted).
    pub fn complete_hold(ctx: Context<CompleteHold>) -> Result<()> {
        let hold = &mut ctx.accounts.hold;
        require!(
            hold.status == HoldStatus::Accepted,
            FeriaCheckError::InvalidStatus
        );
        require_keys_eq!(
            hold.seller,
            ctx.accounts.seller.key(),
            FeriaCheckError::UnauthorizedSeller
        );

        hold.status = HoldStatus::Completed;

        emit!(HoldCompleted {
            hold: hold.key(),
            seller: hold.seller,
            hold_id: hold.hold_id,
        });

        Ok(())
    }

    /// Vendedor cancela solo si sigue Pending.
    pub fn cancel_hold(ctx: Context<CancelHold>) -> Result<()> {
        let hold = &mut ctx.accounts.hold;
        require!(
            hold.status == HoldStatus::Pending,
            FeriaCheckError::InvalidStatus
        );
        require_keys_eq!(
            hold.seller,
            ctx.accounts.seller.key(),
            FeriaCheckError::UnauthorizedSeller
        );

        hold.status = HoldStatus::Cancelled;

        emit!(HoldCancelled {
            hold: hold.key(),
            seller: hold.seller,
            hold_id: hold.hold_id,
        });

        Ok(())
    }
}

// ─── State ───────────────────────────────────────────────────────────────────

#[account]
pub struct Hold {
    pub seller: Pubkey,
    pub buyer: Pubkey,
    pub item_title: String,
    pub item_description: String,
    /// Monto de seña en unidades enteras (ej. Bs × 100). NO es transfer on-chain.
    pub deposit_amount: u64,
    pub status: HoldStatus,
    pub created_at: i64,
    pub hold_id: u64,
    pub bump: u8,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq, InitSpace)]
pub enum HoldStatus {
    Pending,
    Accepted,
    Completed,
    Cancelled,
}

// ─── Accounts ────────────────────────────────────────────────────────────────

#[derive(Accounts)]
#[instruction(hold_id: u64)]
pub struct CreateHold<'info> {
    #[account(mut)]
    pub seller: Signer<'info>,

    /// CHECK: pubkey del comprador (solo se guarda; no firma en create).
    pub buyer: UncheckedAccount<'info>,

    #[account(
        init,
        payer = seller,
        space = HOLD_ACCOUNT_SPACE,
        seeds = [HOLD_SEED, seller.key().as_ref(), &hold_id.to_le_bytes()],
        bump
    )]
    pub hold: Account<'info, Hold>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct AcceptHold<'info> {
    pub buyer: Signer<'info>,

    #[account(
        mut,
        seeds = [HOLD_SEED, hold.seller.as_ref(), &hold.hold_id.to_le_bytes()],
        bump = hold.bump,
        has_one = buyer @ FeriaCheckError::UnauthorizedBuyer
    )]
    pub hold: Account<'info, Hold>,
}

#[derive(Accounts)]
pub struct CompleteHold<'info> {
    pub seller: Signer<'info>,

    #[account(
        mut,
        seeds = [HOLD_SEED, hold.seller.as_ref(), &hold.hold_id.to_le_bytes()],
        bump = hold.bump,
        has_one = seller @ FeriaCheckError::UnauthorizedSeller
    )]
    pub hold: Account<'info, Hold>,
}

#[derive(Accounts)]
pub struct CancelHold<'info> {
    pub seller: Signer<'info>,

    #[account(
        mut,
        seeds = [HOLD_SEED, hold.seller.as_ref(), &hold.hold_id.to_le_bytes()],
        bump = hold.bump,
        has_one = seller @ FeriaCheckError::UnauthorizedSeller
    )]
    pub hold: Account<'info, Hold>,
}

// ─── Events ──────────────────────────────────────────────────────────────────

#[event]
pub struct HoldCreated {
    pub hold: Pubkey,
    pub seller: Pubkey,
    pub buyer: Pubkey,
    pub hold_id: u64,
    pub deposit_amount: u64,
}

#[event]
pub struct HoldAccepted {
    pub hold: Pubkey,
    pub buyer: Pubkey,
    pub hold_id: u64,
}

#[event]
pub struct HoldCompleted {
    pub hold: Pubkey,
    pub seller: Pubkey,
    pub hold_id: u64,
}

#[event]
pub struct HoldCancelled {
    pub hold: Pubkey,
    pub seller: Pubkey,
    pub hold_id: u64,
}

// ─── Errors ──────────────────────────────────────────────────────────────────

#[error_code]
pub enum FeriaCheckError {
    #[msg("Título vacío o > 64 chars")]
    InvalidTitle,
    #[msg("Descripción > 256 chars")]
    InvalidDescription,
    #[msg("deposit_amount debe ser > 0")]
    InvalidDeposit,
    #[msg("Estado inválido para esta acción")]
    InvalidStatus,
    #[msg("Solo el comprador puede aceptar")]
    UnauthorizedBuyer,
    #[msg("Solo el vendedor puede completar/cancelar")]
    UnauthorizedSeller,
}
