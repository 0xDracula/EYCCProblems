{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  buildInputs = [ pkgs.qpdf pkgs.python313Packages.pypdf2 ];
}
