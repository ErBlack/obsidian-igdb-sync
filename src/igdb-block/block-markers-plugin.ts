import {
  Decoration,
  type DecorationSet,
  type EditorView,
  MatchDecorator,
  ViewPlugin,
  type ViewUpdate,
} from "@codemirror/view";
import { BLOCK_END, BLOCK_START } from "./insert-igdb-block.ts";

const decorateMarker = (name: string) =>
  Decoration.line({
    class: `igdb-sync-marker ${name}`,
    attributes: { spellcheck: "false" },
  });

const startLine = decorateMarker("is-start");
const endLine = decorateMarker("is-end");

const decorator = new MatchDecorator({
  regexp: new RegExp(`^(${BLOCK_START}|${BLOCK_END})$`, "g"),
  decorate: (add, from, _to, [marker]) =>
    add(from, from, marker === BLOCK_START ? startLine : endLine),
});

export const blockMarkersPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = decorator.createDeco(view);
    }

    update(update: ViewUpdate) {
      this.decorations = decorator.updateDeco(update, this.decorations);
    }
  },
  { decorations: (plugin) => plugin.decorations },
);
