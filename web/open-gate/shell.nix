{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  buildInputs = [ pkgs.nodejs ];

  shellHook = ''
    export FLAG="eycc{0xDraculax91vy2}"
    export ADMIN_PASS="wegfjwioejgo32r2309ti90supersecretlolll33253"
  '';
}
