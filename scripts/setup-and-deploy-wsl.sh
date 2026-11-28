#!/usr/bin/env bash
# FeriaCheck — setup Solana + Anchor y deploy Devnet (correr dentro de WSL/Ubuntu)
set -euo pipefail

REPO_WIN="/mnt/c/Users/Nicanor/Desktop/hackaton/proyect cheep/feriacheck"
cd "$REPO_WIN"

echo "==> [1/7] Dependencias del sistema"
sudo apt-get update -y
sudo apt-get install -y curl build-essential pkg-config libssl-dev git

echo "==> [2/7] Rust (si falta)"
if ! command -v rustc >/dev/null 2>&1; then
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
fi
# shellcheck disable=SC1091
source "$HOME/.cargo/env"

echo "==> [3/7] Solana CLI"
if ! command -v solana >/dev/null 2>&1; then
  sh -c "$(curl -sSfL https://release.anza.xyz/stable/install)"
fi
export PATH="$HOME/.local/share/solana/install/active_release/bin:$PATH"
echo "solana=$(solana --version)"

echo "==> [4/7] Wallet + Devnet"
mkdir -p "$HOME/.config/solana"
if [[ ! -f "$HOME/.config/solana/id.json" ]]; then
  solana-keygen new --no-bip39-passphrase --outfile "$HOME/.config/solana/id.json" --force
fi
solana config set --url https://api.devnet.solana.com
solana config set --keypair "$HOME/.config/solana/id.json"
echo "address=$(solana address)"
solana airdrop 2 || true
solana airdrop 2 || true
solana balance || true

echo "==> [5/7] Anchor 0.30.1 (AVM)"
if ! command -v avm >/dev/null 2>&1; then
  cargo install --git https://github.com/coral-xyz/anchor avm --locked --force
fi
avm install 0.30.1
avm use 0.30.1
echo "anchor=$(anchor --version)"

echo "==> [6/7] Node deps + build"
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
npm install
anchor build

PROGRAM_ID="$(solana address -k target/deploy/feriacheck-keypair.json)"
echo "PROGRAM_ID=$PROGRAM_ID"

# Actualizar declare_id y Anchor.toml
sed -i "s/declare_id!(\"[^\"]*\")/declare_id!(\"$PROGRAM_ID\")/" programs/feriacheck/src/lib.rs
sed -i "s/feriacheck = \"[^\"]*\"/feriacheck = \"$PROGRAM_ID\"/g" Anchor.toml

anchor build

echo "==> [7/7] Deploy Devnet"
anchor deploy --provider.cluster devnet

echo ""
echo "========================================"
echo "DEPLOY OK"
echo "PROGRAM_ID=$PROGRAM_ID"
echo "IDL=target/idl/feriacheck.json"
echo "========================================"
