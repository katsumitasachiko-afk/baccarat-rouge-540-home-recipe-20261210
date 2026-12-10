"""Publish the adjacent recipe without changing its encoding or punctuation."""

import os
import sys
from pathlib import Path


def open_output_path(folder: Path) -> None:
    """Set public access on directories this run creates, including parents."""
    if folder.is_dir():
        return
    if folder.parent != folder:
        open_output_path(folder.parent)
    try:
        folder.mkdir(mode=0o755)
    except FileExistsError:
        if not folder.is_dir():
            raise
    else:
        folder.chmod(0o755)


def deliver_text() -> tuple[int, int]:
    source_file = Path(__file__).resolve().with_name("recipe.txt")
    original = source_file.read_bytes()
    try:
        wording = original.decode("utf-8")
    except UnicodeDecodeError as problem:
        raise ValueError("recipe.txt must contain valid UTF-8") from problem

    if not wording.strip():
        raise ValueError("recipe.txt has no visible recipe")
    if wording.splitlines() != [wording]:
        raise ValueError("recipe.txt must be one line without a final newline")
    character_total = len(wording)
    if not 1 <= character_total <= 1000:
        raise ValueError(f"recipe.txt has {character_total} characters; allowed: 1..1000")

    output_folder = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    open_output_path(output_folder)
    entry_file = output_folder / "entry.txt"
    entry_file.write_bytes(original)
    entry_file.chmod(0o644)
    if entry_file.read_bytes() != original:
        raise RuntimeError(f"Written artifact differs from recipe.txt: {entry_file}")
    return character_total, len(original)


if __name__ == "__main__":
    try:
        characters, octets = deliver_text()
    except (OSError, ValueError, RuntimeError) as problem:
        print(f"Cannot publish recipe: {problem}", file=sys.stderr)
        raise SystemExit(1) from None
    print(f"entry.txt verified: {characters} characters, {octets} UTF-8 bytes")
