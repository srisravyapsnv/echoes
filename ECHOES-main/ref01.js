const STORIES = {

  // ══════════════════════════════════════════════════════════
  // 1. THE DRAGON'S QUEST  (Fantasy, Ages 8-12)
  // ══════════════════════════════════════════════════════════
  'dragon-quest': {
    title: "The Dragon's Quest",
    genre: "Fantasy",
    ageGroup: "Ages 8–12",
    icon: "🐉",
    teaser: "A young adventurer discovers a magical dragon egg and must help the hatchling find her missing mother.",
    start: 'dq01',
    nodes: {
      dq01: {
        text: `You wake to a strange glow outside your treehouse window. Nestled in the great oak's roots is a shimmering silver egg—and it's cracking open. A tiny dragon no bigger than a kitten peers up at you. She chirps once, and somehow you understand: her name is Luna, and her mother, the Sky Guardian, has been missing for three days.`,
        choices: [
          { label: "Promise Luna you'll help her find her mother", hint: "She nuzzles your hand and purrs", next: 'dq02a' },
          { label: "Carry Luna to Elder Mosswick for advice", hint: "The elder knows more dragon lore than anyone", next: 'dq02b' }
        ]
      },
      dq02a: {
        text: `Luna wraps her warm tail around your wrist like a bracelet and projects a faint map in the air with her breath. Three glowing paths lead toward Crystal Peak. You pack your bag quickly: rope, a canteen, and your grandfather's old compass. Luna sniffs each path in turn, then looks at you expectantly.`,
        choices: [
          { label: "Take the river path through Willowmere Marsh", hint: "Faster, but eerie after dark", next: 'dq03a' },
          { label: "Climb the Ridgeback Trail above the clouds", hint: "Longer, but Luna seems excited by the height", next: 'dq03b' }
        ]
      },
      dq02b: {
        text: `Elder Mosswick gasps when she sees Luna. "The Sky Guardian's hatchling!" She presses an ancient compass etched with dragon runes into your hands. "Follow the warmth of the needle—it points toward dragon magic. Beware the Thornwood: dark vines have spread since the Guardian vanished." Luna flaps her wings impatiently toward the door.`,
        choices: [
          { label: "Head straight for Thornwood with the rune compass", hint: "Luna tugs your sleeve urgently", next: 'dq03a' },
          { label: "Stop at the market first for extra supplies", hint: "A prepared adventurer is a surviving one", next: 'dq03b' }
        ]
      },
      dq03a: {
        text: `The marsh shimmers silver in the morning light. Fireflies spell out impossible patterns between the twisted willows. Then the fog thickens and a Shadow Wolf steps onto the path, its eyes like cold stars. Luna stiffens on your shoulder. The wolf growls low—but its gaze keeps flicking between you and something moving in the reeds.`,
        choices: [
          { label: "Hold very still and let the wolf sniff you first", hint: "Sudden movement could startle it", next: 'dq04a' },
          { label: "Toss your last bit of dried meat toward the reeds", hint: "Give it something to chase", next: 'dq04b' }
        ]
      },
      dq03b: {
        text: `The Ridgeback Trail winds above the clouds. From up here the world looks like a map of itself—and Crystal Peak glitters like a frozen torch on the horizon. Luna spreads her wings to taste the wind and trills excitedly. But the old rope bridge spanning the gorge ahead has snapped in the middle. Far below, a river glints like a thread of silver.`,
        choices: [
          { label: "Rope-swing across using a sturdy pine branch", hint: "It looks just strong enough", next: 'dq04c' },
          { label: "Let Luna glide you across—she's getting bigger", hint: "She's been practising her wingbeats all morning", next: 'dq04b' }
        ]
      },
      dq04a: {
        text: `You stand statue-still. Luna copies you perfectly. The Shadow Wolf circles once, twice—then lowers its head and whines. Tangled in the reeds is a wolf pup, barely visible. It's stuck fast. The wolf isn't threatening you; it's asking for help. Luna chirps softly as if to say: *obviously*.`,
        choices: [
          { label: "Wade in carefully and free the pup with your hands", hint: "The mother wolf watches your every move", next: 'dq05a' },
          { label: "Use your rope to drag the pup free from a safe distance", hint: "Slower, but keeps you out of reach of those jaws", next: 'dq05b' }
        ]
      },
      dq04b: {
        text: `Your gambit works—whether the wolf is distracted or Luna carries you wobbling and laughing across the gorge, you reach the far side breathless and grinning. Beyond a stand of silver birches you find something half-buried in the soil: a lantern that never goes out, its flame the colour of dragon scales.`,
        choices: [
          { label: "Take the lantern—it might light dark passages ahead", hint: "Luna seems drawn to its glow", next: 'dq05c' },
          { label: "Leave it—it may belong to someone", hint: "Your grandmother always said: take only memories", next: 'dq05a' }
        ]
      },
      dq04c: {
        text: `You swing across the gorge with a whoop, land rolling in the gravel, and sit up laughing. Luna dive-bombs you playfully from above. On the far side you find a camp with still-warm embers and scattered maps. Someone else is searching for the Sky Guardian. A note pinned to a tree reads: *"Don't trust the Keeper of the Gate. He's under a spell."*`,
        choices: [
          { label: "Heed the warning and plan a route around the Gate", hint: "Caution saves lives", next: 'dq05b' },
          { label: "Go to the Gate anyway—spells can be broken", hint: "Running away never broke any curse", next: 'dq05c' }
        ]
      },
      dq05a: {
        text: `The wolf pup shakes itself dry and the mother wolf bows her great head to you—a real bow, deliberate and slow. She trots ahead and you follow, Luna riding your shoulder. The wolf leads you to a hollow tree stuffed with treasure: glass bottles of moonwater, a spool of silver thread, and a map scratched on bark showing a secret tunnel under Crystal Peak.`,
        choices: [
          { label: "Take the moonwater—it might break the dark magic", hint: "It smells like winter storms", next: 'dq06a' },
          { label: "Take the tunnel map—a hidden entrance changes everything", hint: "Surprise is better than brute force", next: 'dq06b' }
        ]
      },
      dq05b: {
        text: `Deeper into the forest the trees begin to whisper. Not the wind—actual words, soft and slow. Luna's scales flicker nervously. You round a mossy stone and find a forest spirit, amber-bright, tangled in dark thornvines that pulse with shadow-magic. She can barely keep her eyes open and reaches toward you weakly.`,
        choices: [
          { label: "Cut the thornvines away with your pocketknife", hint: "Each vine writhes like it's alive", next: 'dq06a' },
          { label: "Pour your canteen water on the roots to weaken them", hint: "Dark magic often hates pure water", next: 'dq06b' }
        ]
      },
      dq05c: {
        text: `The Keeper of the Gate is a stone giant whose eyes glow an unnatural purple—definitely spelled. He raises a fist the size of a cart. Luna steps forward and breathes silver flame directly at the purple glow in his eyes. The giant blinks. The purple flickers. For a moment, you see the real him—confused and frightened beneath the spell.`,
        choices: [
          { label: "Speak kindly to the real Keeper underneath the spell", hint: "Sometimes words do what force cannot", next: 'dq06c' },
          { label: "Look for the source of the spell—a gem, a ring, something physical", hint: "Spells need anchors", next: 'dq06b' }
        ]
      },
      dq06a: {
        text: `Whether the forest spirit glows back to life or the moonwater glimmers in your pack, you feel the air change—lighter, less heavy with shadow-magic. Luna sneezes and three tiny silver sparks shoot from her nostrils. She's growing stronger the closer you get to Crystal Peak, as though her mother's presence is feeding her courage.`,
        choices: [
          { label: "Pick up the pace—Luna is almost running now", hint: "Follow her instincts", next: 'dq07a' },
          { label: "Rest briefly and let Luna lead at her own speed", hint: "A rested adventurer thinks clearly", next: 'dq07b' }
        ]
      },
      dq06b: {
        text: `The tunnel map—or the weakened roots—gives you a new route. You crawl through a passage smelling of cold stone and old magic, Luna lighting the way with soft pulses from her scales. The tunnel opens into a vast underground chamber. In its centre, a stone door sealed with dark crystal. Chiselled above it: *"Only a freely given gift will open this door."*`,
        choices: [
          { label: "Offer the lantern that never goes out", hint: "A real gift is one that costs you something", next: 'dq07c' },
          { label: "Press your hand to the crystal and offer your courage", hint: "The most real things are never objects", next: 'dq07a' }
        ]
      },
      dq06c: {
        text: `You speak gently and the giant's purple eyes water. He manages three words: *"Crown. Remove. Please."* Around his neck hangs a circlet of black stone you hadn't noticed. Luna, moving faster than thought, snatches it in her claws and crushes it against a boulder. The giant shudders, shrinks, and becomes a normal-sized old man sitting in the dust, weeping with relief.`,
        choices: [
          { label: "Help the old Keeper to his feet and ask what he knows", hint: "He's been imprisoned here a long time", next: 'dq07b' },
          { label: "Leave him to rest and press on to Crystal Peak", hint: "The Sky Guardian can't wait much longer", next: 'dq07c' }
        ]
      },
      dq07a: {
        text: `Luna sprints ahead on all four legs, wings beating for extra speed. You chase her up a slope of white quartz that rings like glass underfoot. At the crest, Crystal Peak looms—close enough now to see the dark seal wrapped around its base like a belt of shadow. A figure in a grey cloak sits at the foot of the Peak, head bowed.`,
        choices: [
          { label: "Approach the cloaked figure carefully", hint: "Friend or foe—you don't know yet", next: 'dq08a' },
          { label: "Circle wide and look for the seal's weak point yourself", hint: "Don't risk another delay", next: 'dq08b' }
        ]
      },
      dq07b: {
        text: `You rest in a clearing of soft moss while Luna dozes on your chest, her heartbeat a tiny drum. Studying the bark map and rune compass together, a pattern emerges: the shadow seal was cast from four anchor points around Crystal Peak—and you've been moving toward the nearest one without knowing it. One anchor weakened means one quarter of the seal already compromised.`,
        choices: [
          { label: "Go for the second anchor point directly", hint: "Methodical progress wins the day", next: 'dq08a' },
          { label: "See if Luna can sense all four anchors at once from here", hint: "Dragon instinct may be faster than maps", next: 'dq08b' }
        ]
      },
      dq07c: {
        text: `The freed Keeper—or the underground door—yields a dragonbone key on a cord of woven moonlight. It hums softly when Luna touches it with her nose. "That's it," you whisper. She blinks her golden eyes in what you've come to recognise as her version of *yes*. The final gate to Crystal Peak is directly ahead.`,
        choices: [
          { label: "Go straight to the gate at a run", hint: "You're so close now", next: 'dq08b' },
          { label: "Approach slowly and look for traps first", hint: "Almost finished is the most dangerous moment", next: 'dq08a' }
        ]
      },
      dq08a: {
        text: `The cloaked figure looks up—a girl your age, with silver streaks in her hair. She is the old Keeper's daughter, she says, searching for her father. When you explain what happened she bursts into tears of relief. She knows Crystal Peak well—every path, every hidden approach. She offers to guide you to the seal's core.`,
        choices: [
          { label: "Accept her help gratefully", hint: "Two heads are better than one", next: 'dq09a' },
          { label: "Thank her but ask her to wait—it's too dangerous", hint: "She's been through enough today", next: 'dq09b' }
        ]
      },
      dq08b: {
        text: `The weak point in the seal glows faintly violet—or Luna's nose leads you to all four anchor points in rapid succession. Either way, you now stand before the seal itself: a wall of shadow-crystal stretched across Crystal Peak's entrance, pulsing slowly like a sleeping heartbeat. Luna presses her forehead to it and whimpers. Her mother is right behind it.`,
        choices: [
          { label: "Pour the moonwater over the seal", hint: "Pure things dissolve dark magic—if you have it", next: 'dq09a' },
          { label: "Use the dragonbone key on the lock-shaped shadow at the centre", hint: "Every seal has a keyhole—if you have the key", next: 'dq09b' }
        ]
      },
      dq09a: {
        text: `With help—with moonwater—with courage—the seal cracks. A sound like a thunderstorm trapped in a bottle. Shadow-crystal splinters cascade to the ground and dissolve in the mountain air. The entrance to Crystal Peak stands open. The air coming from inside smells of cold lightning and something warm underneath—something magnificently, unmistakably alive.`,
        choices: [
          { label: "Let Luna go first—this is her moment", hint: "She's been leading this whole time anyway", next: 'dq10a' },
          { label: "Walk in side by side", hint: "You've come this far together", next: 'dq10b' }
        ]
      },
      dq09b: {
        text: `The key turns. The seal doesn't crack—it shatters, all at once, in a single moment of silence followed by a roar of released magic that flattens the grass for fifty metres around. When you look up, the entrance to Crystal Peak stands open. Luna is already through it, running, crying in short silver-flame bursts that light the walls ahead of her.`,
        choices: [
          { label: "Race after her", hint: "She needs you there for this", next: 'dq10a' },
          { label: "Walk in slowly—let the moment breathe", hint: "Some things shouldn't be rushed", next: 'dq10b' }
        ]
      },
      dq10a: {
        text: `Inside Crystal Peak the walls are veined with light. At the far end of the chamber, curled around a column of ice, is the Sky Guardian—enormous, magnificent, still alive. Her eyes open as Luna crashes into her. The sound the Sky Guardian makes is not a roar. It is something much softer. She lifts her great head and looks directly at you.`,
        choices: [
          { label: "Bow respectfully to the Sky Guardian", hint: "She has been through an ordeal—courtesy matters", next: 'dq_fin' },
          { label: "Simply smile—words feel too small for this moment", hint: "Sometimes presence is enough", next: 'dq_fin' }
        ]
      },
      dq10b: {
        text: `You walk through Crystal Peak's glittering halls slowly, deliberately. The dark magic is already retreating—colours returning to the stone, warmth returning to the air. Luna leads you to the heart of the mountain where the Sky Guardian waits, one great amber eye already open, watching you approach with an expression that needs no translation: *thank you*.`,
        choices: [
          { label: "Tell Luna she did most of the work—because she did", hint: "Credit where it's due", next: 'dq_fin' },
          { label: "Ask the Sky Guardian if she is alright", hint: "Check on people first, celebrate second", next: 'dq_fin' }
        ]
      },
      dq_fin: {
        text: `The Sky Guardian rises to her full height—taller than your treehouse. She bends her enormous head until her nose almost touches yours and breathes a single warm breath over you. You feel something settle in your chest like a key turning in a lock. Luna climbs your arm and sits on your head, enormously pleased with herself. "Dragon Friend," the Sky Guardian says, her voice like bells in wind. "When you call, we will answer. Always." You walk home through a forest bright with new magic, knowing this is only the first page of a much longer story.`,
        choices: []
      }
    }
  },

  // ══════════════════════════════════════════════════════════
  // 2. MIDNIGHT MANOR  (Mystery, Adult)
  // ══════════════════════════════════════════════════════════
  'midnight-manor': {
    title: "Midnight Manor",
    genre: "Mystery",
    ageGroup: "Adult",
    icon: "🕵️",
    teaser: "A detective is invited to a gothic mansion where a twenty-year-old murder may finally be solved.",
    start: 'mm01',
    nodes: {
      mm01: {
        text: `Rain hammers the cobblestones as you step into Midnight Manor. Lord Blackwood's guests are already assembled in the gaslit drawing room: Thomas, the nervous heir; Vivienne, a famous actress; Alderton, a disgraced politician; Crane, an art dealer with restless eyes; and Graves, the silent butler. Lord Blackwood announces it plainly: someone here murdered his daughter Eleanor twenty years ago. Tonight, that ends.`,
        choices: [
          { label: "Study each guest's reaction to the announcement", hint: "Micro-expressions are harder to control than words", next: 'mm02a' },
          { label: "Ask Lord Blackwood to show you the original case file first", hint: "Start with facts, not impressions", next: 'mm02b' }
        ]
      },
      mm02a: {
        text: `Thomas's hands are shaking. Vivienne will not meet Blackwood's eyes. Alderton is performing calm too carefully. But it is Crane—supposedly a stranger here—whose gaze flickers, just once, to the east corridor with the familiarity of someone who has walked it before. A tell so small most people would miss it entirely.`,
        choices: [
          { label: "Find a moment to speak with Thomas privately", hint: "Nervous people tell the truth faster", next: 'mm03a' },
          { label: "Invent a reason to examine the east corridor alone", hint: "Follow what the eyes reveal", next: 'mm03b' }
        ]
      },
      mm02b: {
        text: `The case file is thin and frustrating: cause of death listed as a fall from the east tower, ruled accidental, investigation closed in a week. But one photograph stops you. Eleanor photographed on the manor steps, 1953—wearing a ring on her right hand. The coroner's report clearly states a ring was recovered from her left. Either the report is wrong, or this photograph was taken after the supposed death.`,
        choices: [
          { label: "Confront Lord Blackwood with the ring discrepancy tonight", hint: "He invited you here—he can handle directness", next: 'mm03c' },
          { label: "Cross-reference with the portrait gallery before raising it", hint: "Gather more first", next: 'mm03b' }
        ]
      },
      mm03a: {
        text: `You find Thomas in the library, holding a book upside-down. Under gentle pressure he breaks quickly: "She isn't dead." Barely above a whisper. "Father knows. Eleanor faked her death to escape the marriage he arranged. The woman who actually died was a decoy Father hired to protect Eleanor's escape. Someone knew—and killed her instead." He looks sick. "I think it was Graves."`,
        choices: [
          { label: "Ask Thomas for any proof he has against Graves", hint: "Accusations need evidence", next: 'mm04a' },
          { label: "Ask Thomas where Eleanor is right now", hint: "The living victim matters most", next: 'mm04b' }
        ]
      },
      mm03b: {
        text: `Behind the east corridor's largest painting—a woman in a red coat, dated 1961, eight years after Eleanor's supposed death—you find a concealed door. Beyond it: a private sitting room, very recently used. Warm tea on the mantle. A perfume you don't recognise. And on the wall, a photograph of Crane as a young woman beside Eleanor Blackwood. They share the same jaw, the same eyes. The same person.`,
        choices: [
          { label: "Wait in the hidden room for Crane to return", hint: "Patience is a detective's best tool", next: 'mm04c' },
          { label: "Take the photograph and confront everyone in the drawing room", hint: "Sometimes the dramatic move is right", next: 'mm04a' }
        ]
      },
      mm03c: {
        text: `Blackwood doesn't flinch. He sets down his glass. "You're perceptive. Good." He tells you everything: Eleanor is alive. Crane is Eleanor. She came back when she learned he was dying. The woman who died in 1953 was named Ruth, hired to impersonate Eleanor for one week. Someone discovered the arrangement and killed Ruth. Blackwood has spent twenty years unable to pursue justice without exposing his own deception. "I need this resolved before I die."`,
        choices: [
          { label: "Agree to help—but on your own terms, not his", hint: "Establish who is running this investigation", next: 'mm04b' },
          { label: "Ask to speak with Eleanor directly before committing", hint: "You need to hear her version", next: 'mm04c' }
        ]
      },
      mm04a: {
        text: `Thomas hands you a ledger page he's kept hidden for years—household accounts showing Graves received a payment three days after Ruth's death. Not a salary payment. A separate, unlogged sum from an external account. Someone paid Graves around the time of a murder, and it wasn't for polishing silver.`,
        choices: [
          { label: "Present the ledger to Lord Blackwood and let him decide next steps", hint: "This is his house and his history", next: 'mm05a' },
          { label: "Confront Graves directly with the ledger tonight", hint: "Sometimes the direct route is fastest", next: 'mm05b' }
        ]
      },
      mm04b: {
        text: `Eleanor—Crane—meets you in the hidden sitting room at Thomas's arrangement. She is calm, direct, and angry in the contained way of someone who has been angry for a long time. "I didn't know Ruth died until six months ago. Graves wrote to me—he thought I'd be grateful for his silence all these years." She slides a letter across the table. "Instead, I came back."`,
        choices: [
          { label: "Read the letter from Graves carefully", hint: "Blackmailers always reveal too much in writing", next: 'mm05a' },
          { label: "Ask Eleanor what she wants the outcome of tonight to be", hint: "This is fundamentally her story", next: 'mm05c' }
        ]
      },
      mm04c: {
        text: `Eleanor—Crane—stops dead when she sees you waiting. A long silence. Then she sits, folds her hands. "How much do you know?" You tell her. She listens without interrupting. When you finish she nods once. "Graves did it. He found out about Ruth, killed her thinking it would bind Father to him through the secret. He's been collecting on that debt ever since."`,
        choices: [
          { label: "Ask Eleanor how she can be certain it was Graves", hint: "Certainty and proof are different things", next: 'mm05b' },
          { label: "Ask if she has evidence that would stand up in court", hint: "Feelings won't convict anyone", next: 'mm05c' }
        ]
      },
      mm05a: {
        text: `The ledger—or Graves's letter—is damning but not conclusive. You ask Lord Blackwood to arrange everyone in the drawing room at midnight, giving you two hours alone in the east wing. You search systematically: Graves's pantry, his correspondence box, the locked drawer you find by spotting a key taped under a kitchen shelf.`,
        choices: [
          { label: "Open the locked drawer", hint: "Locked things hide important things", next: 'mm06a' },
          { label: "Search Graves's private room upstairs instead", hint: "People hide things closest to themselves", next: 'mm06b' }
        ]
      },
      mm05b: {
        text: `You find Graves in the kitchen, polishing silver. You tell him calmly what you know. He continues polishing. Then: "You can't prove anything." Not a denial. You say: "The ledger says otherwise." He sets down the spoon very carefully. "What do you want?" His tone has changed entirely—from disdain to calculation.`,
        choices: [
          { label: "Tell him you want a full written confession, tonight", hint: "His willingness to negotiate is itself a confession", next: 'mm06c' },
          { label: "Tell him nothing—and search his room while he's occupied here", hint: "Keep him talking, search elsewhere", next: 'mm06b' }
        ]
      },
      mm05c: {
        text: `Eleanor produces a small journal—Ruth's own, recovered from a pawnshop years later. Ruth wrote everything down: the arrangement with Blackwood, her growing unease, and a final entry: *"The butler knows. He told me so himself tonight. He said my life was worth whatever Father would pay to keep me quiet."* The next page is blank. Ruth never wrote again.`,
        choices: [
          { label: "Take the journal as primary evidence", hint: "Ruth's own words are powerful testimony", next: 'mm06a' },
          { label: "Arrange for Eleanor to present it to everyone herself", hint: "Her account will carry more weight than yours", next: 'mm06c' }
        ]
      },
      mm06a: {
        text: `The locked drawer—or Ruth's journal—yields one final piece: a receipt for a train ticket to the coast, dated three days after Ruth's death, in Graves's name. He left and returned. With the ledger, the letter, and this receipt, you now have a chain of evidence that tells a story no innocent man's belongings would tell.`,
        choices: [
          { label: "Bring everything to Blackwood and let him summon the constable", hint: "This is a legal matter now", next: 'mm07a' },
          { label: "Present everything publicly in the drawing room at midnight", hint: "Some truths need witnesses", next: 'mm07b' }
        ]
      },
      mm06b: {
        text: `Graves's room is spartan—a single bed, a crucifix, a locked box under the floorboards. The key is inside the pillowcase: an amateur's hiding place. Inside the box: letters from the external account signed only with initials, and beneath them, a photograph of Ruth taken through a window without her knowledge. He was watching her long before she died.`,
        choices: [
          { label: "Take the letters and photograph as evidence of premeditation", hint: "This changes the legal picture significantly", next: 'mm07a' },
          { label: "Leave everything in place and set a trap for Graves", hint: "Let him incriminate himself tonight", next: 'mm07b' }
        ]
      },
      mm06c: {
        text: `Whether Graves begins to negotiate or Eleanor steps forward with the journal, the atmosphere in the manor shifts. Vivienne corners you in the hallway: "It's Graves, isn't it?" She doesn't wait for your answer. "I knew Eleanor—the real Eleanor—before she disappeared. I came tonight because Blackwood invited me as a witness. I'll testify to anything that needs testifying."`,
        choices: [
          { label: "Accept Vivienne's offer and brief her on what you know", hint: "A credible witness changes outcomes", next: 'mm07a' },
          { label: "Ask Vivienne to say nothing yet—timing matters", hint: "Coordinate the reveal carefully", next: 'mm07b' }
        ]
      },
      mm07a: {
        text: `Lord Blackwood listens to your evidence in silence. When you finish, he picks up the telephone and calls the constable. While you wait, Eleanor enters the drawing room on Blackwood's arm. The other guests stare. Graves, when he sees her, turns the colour of old wax. He knows the game is over before a word is spoken.`,
        choices: [
          { label: "Stay back and let Blackwood lead the confrontation", hint: "This is between them", next: 'mm08a' },
          { label: "Step forward and lay out the evidence for Graves to hear", hint: "He should know exactly what has been assembled", next: 'mm08b' }
        ]
      },
      mm07b: {
        text: `At midnight the drawing room is assembled. You stand at the fireplace and take your time. You lay out each piece: the ledger, the letter, Ruth's journal, the hidden room, the train receipt, the surveillance photograph. The room is absolutely silent. Graves sits very still with the look of someone calculating exits and finding none.`,
        choices: [
          { label: "Give Graves one chance to speak before the constable arrives", hint: "Even the guilty deserve to be heard", next: 'mm08a' },
          { label: "Signal Thomas to lock the doors—let no one leave", hint: "He's already moving toward them", next: 'mm08b' }
        ]
      },
      mm08a: {
        text: `Graves speaks. Not a denial—he's past that. A justification: Lord Blackwood ruined his family when Graves was young, used his father as a scapegoat for the manor's financial losses. Graves came to work here with the intention of leverage. When Ruth's existence gave him that leverage, he chose to make it permanent. He says this without flinching. The constable arrives in the middle of his explanation.`,
        choices: [
          { label: "Let the constable handle the rest—your work is done", hint: "Step back", next: 'mm09' },
          { label: "Ask Blackwood if what Graves said about his family is true", hint: "Justice is sometimes complicated", next: 'mm09' }
        ]
      },
      mm08b: {
        text: `Graves lunges for the door—and finds it locked, Thomas standing against it with his arms crossed and finally, visibly steady. The constable enters through the servant's door. Graves's calculation collapses. He sits back down. His hands are shaking now, which is the first real human thing you've seen from him all evening.`,
        choices: [
          { label: "Watch quietly as the constable takes his statement", hint: "You've done what you came to do", next: 'mm09' },
          { label: "Give the constable your own full summary of the evidence", hint: "Make sure the record is complete", next: 'mm09' }
        ]
      },
      mm09: {
        text: `The constable takes Graves away just after one in the morning. The remaining guests drift to their rooms. You find Blackwood and Eleanor in the study, standing side by side at the window, watching the police motor car disappear down the wet drive. Neither is speaking. Twenty years of missed time standing between two people and slowly, visibly, dissolving.`,
        choices: [
          { label: "Slip out without disturbing them", hint: "Some reunions don't need witnesses", next: 'mm10' },
          { label: "Say goodnight—a word is enough", hint: "Let them know you're glad it ended this way", next: 'mm10' }
        ]
      },
      mm10: {
        text: `You step outside just before two. The rain has stopped. The cobblestones shine. You review the threads: a faked death, a hired decoy, a resentful butler with a long memory, a daughter who came home. The truth was never truly buried—it was waiting in warm tea and old photographs and a woman's ring on the wrong hand.`,
        choices: [
          { label: "Flag the first cab you see and go home", hint: "Some nights earn their rest", next: 'mm_fin' },
          { label: "Walk awhile—you think better moving", hint: "The case still has edges to smooth in your mind", next: 'mm_fin' }
        ]
      },
      mm_fin: {
        text: `By morning the case is in the constable's hands, Eleanor Blackwood has a real name again, and Thomas has already telephoned a solicitor about the estate. You write your case notes at the kitchen table with strong tea going cold beside you. At the bottom of the final page you write only: *truth is patient*. Then you close the file, push it across the table, and make fresh tea. Somewhere across the city, Midnight Manor's lights are finally going out.`,
        choices: []
      }
    }
  },

  // ══════════════════════════════════════════════════════════
  // 3. THE LAST SIGNAL  (Sci-Fi, Young Adult)
  // ══════════════════════════════════════════════════════════
  'last-signal': {
    title: "The Last Signal",
    genre: "Sci-Fi",
    ageGroup: "Young Adult",
    icon: "🚀",
    teaser: "Earth's final space station receives a transmission from 40 light-years away—sent by someone who knew exactly where humanity would be.",
    start: 'ls01',
    nodes: {
      ls01: {
        text: `03:47 station time. Your console erupts with signal. Clean, structured, unmistakably artificial—from 40 light-years away. It contains prime sequences, a stellar map, and a message your translation algorithm renders as: *WE KNEW YOU WOULD BE HERE.* The signal is 40 years old. Whoever sent it calculated Earth's future position with perfect accuracy. Commander Vasquez puts you in charge.`,
        choices: [
          { label: "Run deep spectral analysis before doing anything else", hint: "Understand the signal fully first", next: 'ls02a' },
          { label: "Wake the xenolinguistics AI to check for hidden layers", hint: "First contact transmissions are rarely what they seem on the surface", next: 'ls02b' }
        ]
      },
      ls02a: {
        text: `The analysis takes six hours. What you find makes you sit down slowly: the signal has two distinct layers. The outer is a greeting designed to be parsed by any sufficiently advanced species. The inner layer is encoded in something disturbingly close to early 21st-century binary—as though whoever built this studied us carefully. The inner layer contains a single set of coordinates. In our own solar system.`,
        choices: [
          { label: "Redirect the station's telescope to those coordinates immediately", hint: "See what's there before deciding anything else", next: 'ls03a' },
          { label: "Report the inner layer to Commander Vasquez before acting", hint: "This decision is above your pay grade", next: 'ls03b' }
        ]
      },
      ls02b: {
        text: `The xenolinguistics AI peels back seven encoding layers. At the bottom: a message in proto-mathematics—nearly universal, pre-linguistic. Translated: *We were where you are. We left something for you. Find it before the others do.* Others. You read it three times. Then you call Commander Vasquez and read it to her over the intercom. Silence on the line.`,
        choices: [
          { label: "Recommend immediate action before the 'others' can react", hint: "Urgency may matter here", next: 'ls03a' },
          { label: "Recommend a cautious full-station briefing before anything is decided", hint: "A decision this large needs more than two people", next: 'ls03b' }
        ]
      },
      ls03a: {
        text: `The telescope locks onto the coordinates: a dead star, unremarkable, catalogued in 1987 and ignored since. But orbiting it at a stable resonance point is an object of impossible geometry—symmetrical, metallic, roughly two kilometres across. Its surface radiates at exactly the frequency of the original signal. It has been waiting a very long time.`,
        choices: [
          { label: "Dispatch an unmanned probe to get closer readings", hint: "Gather data before risking crew", next: 'ls04a' },
          { label: "Request authorisation to lead a crewed approach mission", hint: "Some things need human eyes", next: 'ls04b' }
        ]
      },
      ls03b: {
        text: `The station-wide briefing is tense. Earth's relay governments respond within eighteen hours—some want open response, some want silence, some want a military vessel. On day four, the signal changes. A new packet arrives. When you decode it: a countdown. 72 hours. No further context. The room goes very quiet.`,
        choices: [
          { label: "Push hard for a civilian science mission within the deadline", hint: "A countdown suggests the window matters", next: 'ls04a' },
          { label: "Argue for decoding the countdown's endpoint before any mission", hint: "Know what you're racing toward", next: 'ls04b' }
        ]
      },
      ls04a: {
        text: `The probe reaches the object in nineteen hours. Its camera feed shows an aperture opening—like a flower, deliberate and unhurried. Inside: row upon row of crystalline storage units, each glowing at a different frequency, each labelled in the same proto-mathematics from the signal's deepest layer. Your hands are shaking when you report back. "It's a library," you say. "They built us a library."`,
        choices: [
          { label: "Begin downloading immediately—the countdown is still running", hint: "Don't lose the window", next: 'ls05a' },
          { label: "Send an acknowledgment signal first—courtesy before taking", hint: "Basic protocol, even across 40 light-years", next: 'ls05b' }
        ]
      },
      ls04b: {
        text: `The countdown endpoint, decoded, refers to a specific stellar alignment—the dead star will be at maximum visibility from Earth for exactly 72 hours before a 40-year occultation. Whatever they left, the window has a hard close. You take this to Vasquez. Two hours later you're in a shuttle, three crew members behind you, heading for the dead star at maximum burn.`,
        choices: [
          { label: "Approach the object slowly and wait for it to respond", hint: "Let it make the first move", next: 'ls05a' },
          { label: "Broadcast the original signal's prime sequence back at it", hint: "Speak its language", next: 'ls05b' }
        ]
      },
      ls05a: {
        text: `The download begins—or the object responds to your patience and prime sequence. Data starts flowing. The first files are mathematical proofs. Then physical constants, verified to thirty decimal places. Then molecular diagrams. Then something that makes your translation AI flag immediately: a cure. Not a treatment—a complete cure for a disease currently killing four million people a year. Peer-reviewed across an entire civilisation. Just the first file.`,
        choices: [
          { label: "Stop and read the first cure file completely before continuing", hint: "This could be the most important document in human history", next: 'ls06a' },
          { label: "Let it download and document simultaneously—don't slow the transfer", hint: "Read it after; the window is still running", next: 'ls06b' }
        ]
      },
      ls05b: {
        text: `Your signal—or the prime sequence broadcast—produces an immediate response. The object establishes a channel. Not audio, not visual: a direct data feed structured as a tutorial, as though it expected to explain itself to a species that didn't quite know what it was receiving. It begins with: *This is a gift. It is not conditional. It requires nothing in return.*`,
        choices: [
          { label: "Accept the direct feed into the station's main systems", hint: "Full bandwidth, maximum information", next: 'ls06a' },
          { label: "Route it through an isolated server first—verify before integrating", hint: "Security matters even with gifts", next: 'ls06b' }
        ]
      },
      ls06a: {
        text: `As the data flows, Vasquez calls a crisis meeting. Earth's governments have detected the exchange and want it stopped. Some want to shut it down entirely. You have approximately three hours before a political decision closes the transfer permanently. The library is 40% downloaded. You feel the weight of the number acutely.`,
        choices: [
          { label: "Make the case to Vasquez to protect the download at all costs", hint: "This matters more than the politics", next: 'ls07a' },
          { label: "Contact Earth directly—go over the governments, speak to the public", hint: "Transparency changes the political calculus", next: 'ls07b' }
        ]
      },
      ls06b: {
        text: `The isolated server—or the continued download—works. But you notice something in the library's index flagged as *urgent, time-sensitive*. Not cures or energy solutions—a warning. The "others" mentioned in the original message are a civilisation 12 light-years closer to Earth, currently directing attention toward your solar system. The library builders knew. They left this as a heads-up, with a timeline.`,
        choices: [
          { label: "Prioritise downloading the warning section above everything else", hint: "The most urgent thing first", next: 'ls07a' },
          { label: "Download everything—the warning needs its full context", hint: "Don't pull one thread out of the whole", next: 'ls07b' }
        ]
      },
      ls07a: {
        text: `Vasquez backs you—or the public broadcast changes the landscape overnight. Either way, the download continues. With the warning section secured or Vasquez's protection confirmed, other crew members rotate through the data room in shifts cataloguing files. You sleep four hours and dream of the civilisation that built this: what they looked like, what they found funny, why they bothered.`,
        choices: [
          { label: "When you wake, go straight back to the cataloguing", hint: "There's still so much to understand", next: 'ls08a' },
          { label: "When you wake, write a detailed personal log of everything so far", hint: "Someone needs to record this from the inside", next: 'ls08b' }
        ]
      },
      ls07b: {
        text: `The full download—with full context—paints a remarkable picture. The library builders were 50,000 years ahead of humanity when they built this cache. They thrived, expanded, and then chose to stop expanding—and instead seed the galaxy with knowledge for whoever came after. Not purely out of altruism. Out of the conviction that intelligence was rare and worth protecting. They cared that humanity would be okay.`,
        choices: [
          { label: "Spend the remaining transfer time focused on the propulsion data", hint: "Getting beyond our solar system changes everything", next: 'ls08a' },
          { label: "Spend the remaining time on the warning data about the 'others'", hint: "Knowing your neighbours matters most urgently", next: 'ls08b' }
        ]
      },
      ls08a: {
        text: `The transfer closes at exactly the 72-hour mark. The library is complete: 847 terabytes of structured, annotated knowledge across 140 discrete fields. The propulsion data alone will take ten years to translate fully. But in preliminary review, your physics team has already confirmed two principles that rewrite current theory. Vasquez reads their report and sits in silence for a very long time.`,
        choices: [
          { label: "Ask Vasquez what she's thinking", hint: "Her perspective matters", next: 'ls09' },
          { label: "Let her sit—some things need time to land", hint: "Quiet is a kind of respect", next: 'ls09' }
        ]
      },
      ls08b: {
        text: `The warning data is sobering: the "others" are not hostile—but they are competitive, and they have detected Earth's radio signatures for sixty years. The library builders calculated we have between 80 and 120 years before formal contact. Enough time, if we use it well. You stare at the number for a long time. 80 years sounds long. It isn't.`,
        choices: [
          { label: "Recommend the warning becomes humanity's first response priority", hint: "80 years disappears fast", next: 'ls09' },
          { label: "Trust that humanity will handle it—the library gives us better tools", hint: "Better tools help everything", next: 'ls09' }
        ]
      },
      ls09: {
        text: `In the weeks after the transfer, the station becomes part research institute, part diplomatic nexus. Scientists, politicians, philosophers, and one very persistent poet all request access. You sit in on the first formal Earth council briefing—held aboard the station, at your suggestion—and watch people from twenty countries try to grasp what humanity has just been handed.`,
        choices: [
          { label: "Speak at the briefing—you were there, your account matters", hint: "First-person testimony is irreplaceable", next: 'ls10' },
          { label: "Let the scientists present—your role was operational, not political", hint: "Stay in your lane and do it brilliantly", next: 'ls10' }
        ]
      },
      ls10: {
        text: `Six months after the signal, you stand at the observation window alone, just before lights-out. The dead star is no longer dead to you—it has a name in your head now, informal, unofficial: the Librarian. You think about the civilisation that built the cache: what they were afraid of, whether any of them stood at their own version of this window and wondered if their message would find anyone.`,
        choices: [
          { label: "Record a message back to them—even if no one will ever hear it", hint: "Some things are worth doing anyway", next: 'ls_fin' },
          { label: "Stand there awhile longer, quiet, in the dark", hint: "This moment deserves to be felt, not documented", next: 'ls_fin' }
        ]
      },
      ls_fin: {
        text: `You write the message—or simply stand there until the stars feel familiar. Either way, when the lights come back up you know something has settled in you that won't be unsettled. You are not the same person who sat down at that console at 03:47. The Librarian's gift has already begun its long work—in equations scratched on whiteboards, in cures being synthesised in three different labs, in a species that now knows with certainty that it is not alone, and that the universe sometimes leaves the light on.`,
        choices: []
      }
    }
  },

  // ══════════════════════════════════════════════════════════
  // 4. TREASURE COVE  (Adventure, Ages 10-14)
  // ══════════════════════════════════════════════════════════
  'treasure-cove': {
    title: "Treasure Cove",
    genre: "Adventure",
    ageGroup: "Ages 10–14",
    icon: "🏴‍☠️",
    teaser: "You find your great-great-grandfather's secret journal and set sail for a legendary island visible only at the solstice.",
    start: 'tc01',
    nodes: {
      tc01: {
        text: `While clearing the attic, your hand closes around a leather journal wedged behind a loose board. Captain Silverbeard's journal—the real one, not the story your family tells at dinners. The last entry describes Treasure Cove, an island that only appears on navigable charts during the summer solstice. The solstice is in three days. You call your two best friends immediately.`,
        choices: [
          { label: "Study the journal thoroughly before doing anything else", hint: "Silverbeard was meticulous; there will be clues inside", next: 'tc02a' },
          { label: "Call Maya and Rory and start gathering supplies tonight", hint: "Three days isn't much time", next: 'tc02b' }
        ]
      },
      tc02a: {
        text: `The journal is extraordinary. Silverbeard wrote in a layered code—but you crack the first layer using the key hidden in the family crest above the fireplace, which you'd stared at your whole life without understanding. The decoded first entry reads: *"The cove reveals itself when the tide pulls back at dawn on the longest day. The first mark is at the Whispering Rocks."* You know exactly where those are.`,
        choices: [
          { label: "Go to the Whispering Rocks tonight to get ahead", hint: "Early advantage matters in treasure hunting", next: 'tc03a' },
          { label: "Wait until morning and go with Maya and Rory together", hint: "Three brains are better than one", next: 'tc03b' }
        ]
      },
      tc02b: {
        text: `Maya arrives with a detailed coastal chart. Rory arrives with rope, three lanterns, and inexplicable confidence. Together you decode the first layer of Silverbeard's code within an hour—Maya spots the key in the family crest immediately. The first clue points to the Whispering Rocks. The second mentions *"where the albatross rests at dawn"*—a rock offshore the fishermen call Albatross Shelf.`,
        choices: [
          { label: "Start at the Whispering Rocks at first light tomorrow", hint: "Follow the clues in order", next: 'tc03a' },
          { label: "Go straight for Albatross Shelf—skip ahead", hint: "If you already know clue two, why wait for clue one?", next: 'tc03b' }
        ]
      },
      tc03a: {
        text: `The Whispering Rocks hum at high tide—wind forced through narrow crevices creates something almost like speech. You press your ear to the largest rock and listen. A rhythm emerges, matching a notation in the journal's margin: three long, two short. You scan the rock face and find—scratched deep and old—a compass rose and below it: *"Follow the silver seam southeast."*`,
        choices: [
          { label: "Follow the silver seam in the cliff directly southeast", hint: "Trust the clue literally", next: 'tc04a' },
          { label: "Mark the compass bearing and cross-reference with Silverbeard's chart first", hint: "Make sure you're reading it correctly", next: 'tc04b' }
        ]
      },
      tc03b: {
        text: `Albatross Shelf is a broad flat rock that juts into the sea. At dawn an actual albatross is sitting on its highest point, utterly unbothered by you. Beneath the bird—which refuses to move—the rock surface is carved. When the albatross finally glides away to Maya's excitement and Rory's theatrical relief, you can read it: *"The cove lies where three currents meet. At solstice dawn she breathes."*`,
        choices: [
          { label: "Consult the coastal charts for where three currents converge", hint: "The fishermen's charts show current patterns", next: 'tc04a' },
          { label: "Ask harbour-master Flynn—he's sailed every inch of this coast", hint: "Local knowledge beats any map", next: 'tc04b' }
        ]
      },
      tc04a: {
        text: `The silver seam leads southeast to a tidal pool—or the current charts show a convergence point two miles offshore. Either way, you find a waterproof case wedged in a rock crevice, sealed with wax stamped with Silverbeard's anchor crest. Inside: a hand-drawn map far more detailed than anything in the journal, and a compass whose needle points not north but *warm*—toward something magnetic and alive.`,
        choices: [
          { label: "Follow the warm compass needle directly", hint: "Silverbeard built this for someone to trust it", next: 'tc05a' },
          { label: "Combine the new map with the journal entries to plan a full route", hint: "Planning prevents panic later", next: 'tc05b' }
        ]
      },
      tc04b: {
        text: `Harbour-master Flynn squints at your questions, then at the journal, then at you. "Your great-great-grandfather," he says finally. "Well." He produces a rolled chart—old, edges crumbling—that he says was given to him by his own grandfather to hold for "any Silverbeard grandchild that came asking." It shows a path through a reef system that isn't on any official chart. On the back, in Silverbeard's hand: *"The compass in the wax case will do the rest."*`,
        choices: [
          { label: "Find the wax case the chart references before anything else", hint: "Flynn's chart and the wax case are meant to work together", next: 'tc05a' },
          { label: "Follow Flynn's chart as far as it goes and improvise from there", hint: "You can do this", next: 'tc05b' }
        ]
      },
      tc05a: {
        text: `The warm compass leads you through a reef passage barely wide enough for your uncle's boat—Rory on the bow calling depths, Maya on the tiller, you reading the needle. On the far side of the reef, in still water the colour of green glass, an island sits that isn't on any chart you've ever seen. It is exactly as the legend said: real, visible, waiting.`,
        choices: [
          { label: "Circle the island once before landing—look for the best approach", hint: "Never land blind on an unknown shore", next: 'tc06a' },
          { label: "Head straight for the beach—the solstice window won't last forever", hint: "The island might not be visible long", next: 'tc06b' }
        ]
      },
      tc05b: {
        text: `Between Flynn's chart, Silverbeard's journal, and your combined intelligence, you plot a complete route. Day two burns on planning—but day three dawns with you positioned perfectly at the reef passage as the sun clears the horizon. The passage is visible for exactly four hours. You thread through it with fifteen minutes to spare. On the other side: the island. Green and still and absolutely real.`,
        choices: [
          { label: "Land on the north beach where the journal says the first marker is", hint: "Follow the plan", next: 'tc06a' },
          { label: "Look for signs of previous landings before choosing where to go ashore", hint: "Silverbeard may have left marks on the beach", next: 'tc06b' }
        ]
      },
      tc06a: {
        text: `Circling the island—or landing at the north beach—you find ancient stone markers: arrows carved into boulders, pointing inland. The compass needle warms noticeably. Maya spots footprints in a sheltered hollow, decades old and still faintly visible. You follow the arrows into the interior, where the trees are enormous and the light falls green and cathedral-quiet.`,
        choices: [
          { label: "Follow the stone arrows exactly as marked", hint: "Trust Silverbeard's navigation", next: 'tc07a' },
          { label: "Let the compass lead you even when it diverges from the arrows", hint: "The compass may know something the arrows don't", next: 'tc07b' }
        ]
      },
      tc06b: {
        text: `The south beach shows signs of previous landings—cold fire rings, ancient. One fire ring has a stone propped upright with a carving from the journal: *"Deeper and downward—the cave breathes at low tide."* Low tide is in two hours. You have time to either prepare or explore.`,
        choices: [
          { label: "Get to the cave entrance and wait there for low tide", hint: "Be in position early", next: 'tc07a' },
          { label: "Use the two hours to explore the island above ground first", hint: "Know your territory", next: 'tc07b' }
        ]
      },
      tc07a: {
        text: `The arrows lead to a hillside entrance—or low tide reveals a sea cave mouth. Inside: darkness, then Rory's lantern, then wonder. The cave walls are coated in bioluminescent algae that wakes in the lantern's warmth and blooms blue-green-gold around you. The light builds until you can see every detail. In the centre of the cave, on a natural stone shelf, sits a chest sealed with a clasp shaped like Silverbeard's anchor.`,
        choices: [
          { label: "Approach slowly and look for any mechanisms or traps first", hint: "Silverbeard was a careful man", next: 'tc08a' },
          { label: "Go straight to it—you've earned this", hint: "You really have", next: 'tc08b' }
        ]
      },
      tc07b: {
        text: `The compass—or the island's geography explored carefully—leads you to a secondary entrance to the cave system: a narrow cleft in the hillside. You nearly walk past it; Rory spots it. Inside, the algae blooms exactly as you'd imagined from the journal's description. And there on its stone shelf, patient as the tide itself: Silverbeard's chest.`,
        choices: [
          { label: "Open it together—all three hands on the lid at once", hint: "You came together, you open it together", next: 'tc08a' },
          { label: "Let Maya or Rory open it—they worked as hard as you did", hint: "Generosity is its own kind of treasure", next: 'tc08b' }
        ]
      },
      tc08a: {
        text: `The clasp opens without resistance. Inside: not gold. Not jewels. Twelve leather journals, each labelled with a year, all in Silverbeard's hand. Three rolled charts of sea routes no cartographer has ever recorded. A sextant more elegant than anything in any museum. And on top of all of it, sealed with wax, a letter. Addressed: *To the one who followed me here.*`,
        choices: [
          { label: "Open the letter first—it's addressed directly to you", hint: "Some things shouldn't wait", next: 'tc09' },
          { label: "Look at the charts and journals first, then the letter", hint: "Context before conclusion", next: 'tc09' }
        ]
      },
      tc08b: {
        text: `The lid rises and the algae brightens, as though responding. Rory reverently lifts one of the rolled charts. Maya has opened a journal and is reading the first page with wide eyes. Whatever you expected, it wasn't this. They look at you. Then at the letter on top, with your family's name on it in faded ink.`,
        choices: [
          { label: "Open the letter aloud so they can both hear", hint: "They're part of this story now", next: 'tc09' },
          { label: "Read it silently first, then share it", hint: "Some things you need to receive privately before sharing", next: 'tc09' }
        ]
      },
      tc09: {
        text: `The letter reads: *"I have no gold to give you. I spent it on adventures more valuable than any coin, and I regret nothing. What I leave you is this: evidence that the world is stranger and larger than anyone will tell you, and that you have always belonged in it. Every route I charted is yours. Every journal is yours. The sextant will outlast us both. But none of these are the treasure. You know what is."*`,
        choices: [
          { label: "Look at Maya and Rory—yes, you know exactly what the treasure is", hint: "You've known all along, really", next: 'tc10' },
          { label: "Read the postscript—there's one more line at the bottom", hint: "Silverbeard always had one more thing to say", next: 'tc10' }
        ]
      },
      tc10: {
        text: `The postscript reads: *"P.S. The charts and journals belong in the Coastal Heritage Museum at the harbour. They'll know what to do with them. But keep the sextant. You've earned it."* Rory laughs out loud. Maya is crying a little, which she would deny. You hold the sextant and it fits your hand as though it was made for it. Outside the cave the solstice sun is high and brilliant.`,
        choices: [
          { label: "Begin the journey home—you have a lot to carry and explain", hint: "The adventure isn't over; it's just becoming the next thing", next: 'tc_fin' },
          { label: "Sit in the cave a little longer before leaving", hint: "Let it settle first", next: 'tc_fin' }
        ]
      },
      tc_fin: {
        text: `You sail home with the tide behind you, the journals and charts carefully wrapped, the sextant in your lap. Maya falls asleep against Rory's shoulder. The island is already invisible behind you—back beneath whatever tidal magic conceals it for another year. You watch the harbour grow larger and think about Silverbeard, who sailed these same waters with probably the same feeling you have now: that the world is enormous and you have only just begun to be in it. The museum calls it the most significant maritime discovery in fifty years. You call it Tuesday. The next adventure starts on Wednesday.`,
        choices: []
      }
    }
  },

  // ══════════════════════════════════════════════════════════
  // 5. ECHO CHAMBER  (Thriller, Adult)
  // ══════════════════════════════════════════════════════════
  'echo-chamber': {
    title: "Echo Chamber",
    genre: "Thriller",
    ageGroup: "Adult",
    icon: "🎭",
    teaser: "A psychologist's mysterious patient predicts the future—and every echo seems to circle back to the doctor themselves.",
    start: 'ec01',
    nodes: {
      ec01: {
        text: `Patient 17 arrived a month ago with no memory of their identity, claiming to hear echoes of conversations before they happen. You diagnosed dissociation. Then they predicted your colleague's car accident word for word, three days before it occurred. Today they look at you with terrified eyes and say: *"Dr. Mercer. In three days you will make a choice that could destroy everything. The echoes are getting louder. They are all about you."*`,
        choices: [
          { label: "Maintain clinical distance—document the statement and observe", hint: "Science demands rigour even when it's uncomfortable", next: 'ec02a' },
          { label: "Ask Patient 17 to describe the echoes in more detail", hint: "Engage with the content rather than pathologising it immediately", next: 'ec02b' }
        ]
      },
      ec02a: {
        text: `You document everything methodically and refer the statement to your supervisor, Dr. Lund. He reads your notes, nods, and says: "Classic transference." He seems untroubled. That evening, reviewing your own session files, you find a discrepancy: a session from three weeks ago you have no memory of conducting. Your handwriting. Your timestamps. In your own notes you wrote: *"Patient mirrors therapist. This is not dissociation."*`,
        choices: [
          { label: "Call your colleague Dr. Osei to review the notes with you tonight", hint: "An outside eye may see what you can't", next: 'ec03a' },
          { label: "Confront Patient 17 with the unexplained session note tomorrow", hint: "They may know something about it", next: 'ec03b' }
        ]
      },
      ec02b: {
        text: `Patient 17 describes the echoes precisely: overlapping voices, conversations playing forward and backward simultaneously. "In one version," they say, "you trust the wrong person completely. In another, you don't trust the right one." They pause. "The choice is about a document. Something you're shown. And I think it's going to happen in your office—within three days."`,
        choices: [
          { label: "Audit your office for anything unusual—drawers, files, devices", hint: "Take the warning literally", next: 'ec03a' },
          { label: "Review your upcoming schedule for any unusual meetings", hint: "Know when the moment will come", next: 'ec03b' }
        ]
      },
      ec03a: {
        text: `Dr. Osei reviews your notes—or you search your office. Either way you find the same thing from different directions: someone with administrator access to the hospital records system has been modifying your files. Backdated entries. Fabricated notes in your session format. Building a picture of professional misconduct that doesn't reflect anything you've ever actually done. The modifications came from Dr. Lund's system credentials.`,
        choices: [
          { label: "Go to the hospital's legal counsel immediately—tonight if possible", hint: "This requires an authority above Lund", next: 'ec04a' },
          { label: "Set a quiet data trap and gather more evidence before acting", hint: "Move when you have everything, not before", next: 'ec04b' }
        ]
      },
      ec03b: {
        text: `Patient 17's words about a document—or your reviewed schedule—surface something: an ethics board hearing in four days, initiated by a former patient claiming you violated confidentiality. You'd been told it was routine. Now you look at it again. Former patient discharged nine months ago. Sudden appearance of Patient 17, whose intake paperwork was processed by Dr. Lund personally.`,
        choices: [
          { label: "Pull the former patient's full case file and Lund's intake notes side by side", hint: "Read everything together", next: 'ec04a' },
          { label: "Ask Patient 17 directly: what do they know about Dr. Lund?", hint: "You've been dancing around the central question", next: 'ec04b' }
        ]
      },
      ec04a: {
        text: `The legal counsel—or the case files read together—reveal a pattern. Dr. Lund has a personal connection to your former patient: a photograph on his desk confirms it, taken at a private social gathering. The ethics complaint was coordinated. The falsified session notes were designed to corroborate its specific allegations precisely. It is meticulous. It would have worked. If Patient 17 hadn't warned you.`,
        choices: [
          { label: "Document everything and go to the independent ethics board directly", hint: "Bypass Lund entirely", next: 'ec05a' },
          { label: "Confront Lund with the photograph and see what he does", hint: "Sometimes direct confrontation is faster", next: 'ec05b' }
        ]
      },
      ec04b: {
        text: `Patient 17 listens to your question about Lund without expression. Then: "He processed my intake. He assigned me to you specifically." A pause. "I think I was supposed to destabilise you—make you seem erratic before the hearing. The echoes I hear—" they stop. "I'm not sure they're echoes at all. I think I'm remembering things I was told under sedation. Things I wasn't supposed to remember."`,
        choices: [
          { label: "Arrange for an independent neurological evaluation of Patient 17 immediately", hint: "If they were sedated and briefed, there may be physical evidence", next: 'ec05a' },
          { label: "Ask Patient 17 if they'd be willing to testify about what they remember", hint: "Their testimony could change everything", next: 'ec05b' }
        ]
      },
      ec05a: {
        text: `The independent ethics board—or Patient 17's neurological evaluation—begins building a counter-case. The evaluation reveals traces consistent with administered sedatives in Patient 17's recent history. The board receives your documentation. Within 48 hours, the original ethics complaint is placed under review and Lund is notified that he himself is under investigation.`,
        choices: [
          { label: "Stay at the hospital and continue your regular work—don't retreat", hint: "Normal behaviour is its own statement", next: 'ec06a' },
          { label: "Request a brief leave of absence—you need to think clearly", hint: "Distance is sometimes wisdom", next: 'ec06b' }
        ]
      },
      ec05b: {
        text: `Patient 17 agrees to testify. Lund, confronted with the photograph, initially claims coincidence—then tries to reframe it as appropriate community involvement. When Dr. Osei produces the server logs showing Lund's credentials used at 2 AM on three separate occasions, Lund's composure fractures. He says: "This isn't what it looks like." It is exactly what it looks like.`,
        choices: [
          { label: "Let the hospital legal team handle it from here", hint: "You've done your part", next: 'ec06a' },
          { label: "Stay closely involved and give a full witness account to the board", hint: "Your testimony completes the picture", next: 'ec06b' }
        ]
      },
      ec06a: {
        text: `You return to work. The ward feels different—quieter, or perhaps you're simply less afraid. Patient 17 is still in your caseload. In your next session they report that the echoes have changed: less urgent, less layered. "They're fading," they say. "I think whatever was supposed to happen—didn't happen." They sound surprised and relieved in equal measure.`,
        choices: [
          { label: "Gently begin addressing what Patient 17 actually needs therapeutically", hint: "They came in as a pawn but they're still a patient", next: 'ec07a' },
          { label: "Ask if they'd prefer to be transferred to a different therapist—a fresh start", hint: "The complexity between you is real and worth acknowledging", next: 'ec07b' }
        ]
      },
      ec06b: {
        text: `Your witness account is detailed and meticulous—or your leave gives you the distance to write it clearly and completely. The board hearing takes four days. Evidence mounts. By day three, Lund has stopped attending. By day four, his solicitor is negotiating terms. The former patient who filed the original complaint recants in writing. The malpractice case collapses before it formally began.`,
        choices: [
          { label: "Return to the hospital the morning after the hearing concludes", hint: "Getting back to work is part of recovery", next: 'ec07a' },
          { label: "Take one more week before returning—some things need time", hint: "Self-care isn't self-indulgence", next: 'ec07b' }
        ]
      },
      ec07a: {
        text: `Patient 17—Dr. Yara Solis, as you now know, a psychiatric researcher who entered voluntarily—sits across from you. The investigation is complete. Lund has been suspended. The ward is adjusting. You ask her: outside of all of this, what does she actually need? She thinks for a long moment. "I think I need to talk to someone about the fact that I'm not sure where Yara Solis ends and Patient 17 begins." You understand that more than she knows.`,
        choices: [
          { label: "Offer to be that someone—on a voluntary and fully transparent basis", hint: "The therapeutic relationship can survive complexity", next: 'ec08' },
          { label: "Recommend a colleague who can offer her a cleaner slate", hint: "Sometimes the kindest thing is a referral", next: 'ec08' }
        ]
      },
      ec07b: {
        text: `The week—or the morning back—settles something. You return to your office and find it unchanged, which surprises you. You'd expected it to feel different. Instead it feels like yours again. A note has been slipped under the door: Dr. Solis, requesting one final voluntary session. Below the request, in careful handwriting: *"Thank you for not dismissing what sounded impossible."*`,
        choices: [
          { label: "Schedule the session—you owe her a proper conclusion", hint: "This story deserves a real ending", next: 'ec08' },
          { label: "Write her a short reply note before doing anything else", hint: "Acknowledge what she said first", next: 'ec08' }
        ]
      },
      ec08: {
        text: `The final session with Dr. Solis is quiet. Professional but warm. She tells you she's been offered a research position in another city—something entirely unconnected to any of this. She thinks she'll take it. "The echoes," she says at the end. "Whatever they actually were—I don't hear them anymore. But I think they worked." She stands to leave, then turns back. "You made the right choice. In every version."`,
        choices: [
          { label: "Simply thank her and wish her well", hint: "Enough has been said", next: 'ec09' },
          { label: "Ask her what she means by 'every version'", hint: "You still have questions", next: 'ec09' }
        ]
      },
      ec09: {
        text: `Whether she answers or simply smiles and leaves, the session ends. You sit alone in the office. Outside, the hospital continues: beepers, footsteps, the distant sound of a television in a waiting room. You pick up your notepad and write the date at the top of a new page. Below it, a question you won't answer today but need to ask: *What do I actually know about the nature of perception?* You underline it. Then you begin.`,
        choices: [
          { label: "Stay and write for the rest of the afternoon", hint: "Something is coming clear", next: 'ec10' },
          { label: "Close the notepad and go home—some questions keep", hint: "Rest is thinking too", next: 'ec10' }
        ]
      },
      ec10: {
        text: `Months later, you're presenting a paper at a conference. Title: *"When the Impossible Presents Clinically: Notes from a Case."* The room is full. You'd expected scepticism; instead you find colleagues who lean forward, who scribble notes, who find you afterwards and say: *"That happened to me once too."* The world is stranger than your training prepared you for. You have decided this is not a problem. It is a beginning.`,
        choices: [
          { label: "Stay for the full conference and talk to everyone", hint: "You've been waiting to have these conversations", next: 'ec_fin' },
          { label: "Leave early—you have a new patient at three", hint: "The work continues", next: 'ec_fin' }
        ]
      },
      ec_fin: {
        text: `You close Patient 17's file for the last time—Dr. Solis's file. It's thick now: intake notes, session transcripts, investigation documents, your signed account, and at the very back, the page where you wrote *"This is not dissociation"* and not yet known why. You slide it into the archive. Outside your window the city is its usual complicated self. You have a new patient at three. You will listen to them carefully—more carefully than you listened before. That, in the end, is what changed.`,
        choices: []
      }
    }
  }

}; // end STORIES