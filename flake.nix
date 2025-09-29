{
  description = "Development environment with Bun.js";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            bun
            # Optional additional tools for JavaScript/TypeScript development
            nodejs_20
            typescript
            # Version control
            git
            # Text editors/tools
            vim
            curl
            wget
          ];

          shellHook = ''
            echo "🥟 Bun.js development environment"
            echo "Bun version: $(bun --version)"
            echo ""
            echo "Available commands:"
            echo "  bun --help     - Show bun help"
            echo "  bun init       - Initialize a new project"
            echo "  bun install    - Install dependencies"
            echo "  bun run        - Run a script"
            echo "  bun dev        - Start development server (if configured)"
            echo ""
          '';

          # Environment variables
          BUN_INSTALL = "$HOME/.bun";
          PATH = "$BUN_INSTALL/bin:$PATH";
        };

        # Alternative shell with minimal setup (just Bun)
        devShells.minimal = pkgs.mkShell {
          buildInputs = with pkgs; [
            bun
          ];

          shellHook = ''
            echo "🥟 Minimal Bun.js environment ready"
            bun --version
          '';
        };

        # Shell for production-like environment
        devShells.production = pkgs.mkShell {
          buildInputs = with pkgs; [
            bun
            git
          ];

          shellHook = ''
            echo "🥟 Production Bun.js environment"
            echo "Bun version: $(bun --version)"
          '';

          BUN_ENV = "production";
        };

        # Package for Bun (if you want to install it as a package)
        packages.default = pkgs.bun;

        # You can also create a custom package that bundles your app
        # packages.my-bun-app = pkgs.stdenv.mkDerivation {
        #   name = "my-bun-app";
        #   src = ./.;
        #   buildInputs = [ pkgs.bun ];
        #   buildPhase = ''
        #     bun install
        #     bun build ./src/index.ts --outdir ./dist
        #   '';
        #   installPhase = ''
        #     mkdir -p $out/bin
        #     cp -r dist/* $out/bin/
        #   '';
        # };

        # Formatter for the flake
        formatter = pkgs.nixpkgs-fmt;
      });
}