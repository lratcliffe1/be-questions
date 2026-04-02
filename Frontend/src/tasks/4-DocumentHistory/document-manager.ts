/**
 * BUG REPORTS:
 *
 * 1. "When I start a new document using a default template, and then edit a block of text,
 *    the default template's text changes too! It's ruining the templates."
 *
 * 2. "The Undo button is broken. When I click it, nothing happens to the text,
 *    even though the history count goes down."
 *
 * 3. "When I click 'View Top Tags', it works. But afterwards, the tags on my actual
 *    document are permanently reordered alphabetically!"
 */

export interface DocumentState {
	title: string;
	metadata: {
		author: string;
		tags: string[];
	};
	blocks: { id: string; content: string }[];
}

/**
 * Manages the state of a single document, including its content,
 * metadata, and revision history to support undo operations.
 * TODO: Fix the bugs reported above.
 */
export class DocumentManager {
	private currentState: DocumentState;
	private history: DocumentState[] = [];

	constructor(initialState: DocumentState) {
		// Initialize the document with the provided state (e.g. a default template)
		this.currentState = this.cloneState(initialState);
	}

	/**
	 * Retrieves the current, active state of the document.
	 */
	public get state(): DocumentState {
		return this.currentState;
	}

	/**
	 * Updates the document's title and saves the previous state to history.
	 */
	public updateTitle(newTitle: string): void {
		this.history.push(this.cloneState(this.currentState));
		this.currentState = {
			...this.currentState,
			title: newTitle,
		};
	}

	/**
	 * Modifies the content of a specific block and saves the previous state to history.
	 */
	public updateBlock(blockId: string, newContent: string): void {
		this.history.push(this.cloneState(this.currentState));

		this.currentState = {
			...this.currentState,
			blocks: this.currentState.blocks.map((block) => (block.id === blockId ? { ...block, content: newContent } : block)),
		};
	}

	/**
	 * Reverts the document to its previous state.
	 * @returns true if the undo was successful, false if there is no history.
	 */
	public undo(): boolean {
		if (this.history.length === 0) {
			return false;
		}

		const previousState = this.history.pop();
		if (previousState) {
			this.currentState = previousState;
			return true;
		}
		return false;
	}

	/**
	 * Returns a preview of the first 3 tags associated with the document, sorted alphabetically.
	 */
	public getTopTags(): string[] {
		return [...this.currentState.metadata.tags].sort().slice(0, 3);
	}
	/**
	 * Generates a preview of the document state with a new tag added.
	 *
	 * The UI needs to show what the document would look like if a new tag were added,
	 * without actually applying the change to the active document.
	 */
	public previewTagAddition(newTag: string): DocumentState {
		return {
			...this.currentState,
			metadata: {
				...this.currentState.metadata,
				tags: [...this.currentState.metadata.tags, newTag],
			},
			blocks: this.currentState.blocks.map((block) => ({ ...block })),
		};
	}

	private cloneState(state: DocumentState): DocumentState {
		return {
			...state,
			metadata: {
				...state.metadata,
				tags: [...state.metadata.tags],
			},
			blocks: state.blocks.map((block) => ({ ...block })),
		};
	}
}
