"""Build the book with stable URLs regardless of the editorial folder layout."""

from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

from search_index import update_search

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_build" / "site"


def build():
    # Quarto uses the source path for the page URL. Stage by slug so moving an
    # article between topic folders never breaks a public link.
    with TemporaryDirectory(prefix="one-over-z-") as temp:
        book = Path(temp) / "book"
        shutil.copytree(ROOT / "site", book)
        pages = {}
        for source in sorted((ROOT / "pages").rglob("*.qmd")):
            slug = source.stem.casefold()
            if slug in pages:
                raise ValueError(f"Duplicate page name: {source} and {pages[slug]}")
            pages[slug] = source
            shutil.copyfile(source, book / source.name)

        subprocess.run(["quarto", "render"], cwd=book, check=True)
        rendered = book / "_site"
        for page in pages.values():
            if not (rendered / page.with_suffix(".html").name).is_file():
                raise ValueError(f"Missing output for {page}. Check site/_quarto.yml.")
        if not (rendered / "search.json").is_file():
            raise ValueError("Missing search index")

        update_search(rendered)
        if OUTPUT.exists():
            shutil.rmtree(OUTPUT)
        shutil.copytree(rendered, OUTPUT)
        print(f"Built {len(pages)} pages in {OUTPUT}")


if __name__ == "__main__":
    build()
