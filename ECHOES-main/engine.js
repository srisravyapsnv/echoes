// ============================================================
// ECHOES — Pure Logic Story Engine
// ============================================================

class StoryEngine {
  constructor() {
    this.currentStory    = null;
    this.currentStoryId  = null;
    this.currentNodeId   = null;
    this.choiceHistory   = [];   // array of choice labels made
    this.roundNumber     = 0;    // increments each time the player makes a choice
  }

  initialize(storyId) {
    const story = STORIES[storyId];
    if (!story) throw new Error(`Unknown story: ${storyId}`);
    this.currentStory   = story;
    this.currentStoryId = storyId;
    this.currentNodeId  = story.start;
    this.choiceHistory  = [];
    this.roundNumber    = 0;
  }

  getCurrentNode() {
    if (!this.currentStory) return null;
    const node = this.currentStory.nodes[this.currentNodeId];
    if (!node) {
      console.error(`Missing node: ${this.currentNodeId}`);
      return null;
    }
    return node;
  }

  // Returns the new node after advancing
  makeChoice(choiceIndex) {
    const node = this.getCurrentNode();
    if (!node || !node.choices || choiceIndex >= node.choices.length) {
      throw new Error('Invalid choice');
    }
    const choice = node.choices[choiceIndex];
    if (!choice.next) throw new Error(`Choice ${choiceIndex} has no 'next' field`);

    this.choiceHistory.push(choice.label);
    this.roundNumber++;
    this.currentNodeId = choice.next;

    const next = this.getCurrentNode();
    if (!next) throw new Error(`Node not found: ${this.currentNodeId}`);
    return next;
  }

  // A node is a terminal ending only if choices array is empty
  isEnding() {
    const node = this.getCurrentNode();
    return !node || !node.choices || node.choices.length === 0;
  }

  getProgress() {
    // Count total non-terminal nodes for an estimate of story length
    const nodes = Object.values(this.currentStory.nodes);
    const totalChoiceNodes = 10;
    const pct = Math.min(100, Math.round((this.roundNumber / totalChoiceNodes) * 100));
    return {
      current: this.roundNumber,
      total: totalChoiceNodes,
      percentage: pct
    };
  }

  getChoiceTrail() {
    return [...this.choiceHistory];
  }

  reset() {
    this.currentStory   = null;
    this.currentStoryId = null;
    this.currentNodeId  = null;
    this.choiceHistory  = [];
    this.roundNumber    = 0;
  }
}

const storyEngine = new StoryEngine();