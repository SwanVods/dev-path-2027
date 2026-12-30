export default {
  hook: 'You make people say "one more round" until it is way past bedtime.',
  start: [
    ['Describe your game in one sentence', 'Tell it to a friend. If they look confused, the idea is still too complicated.'],
    ['Cut the idea in half', 'Almost everyone aims too big with their first game, so cut again if it still feels heavy.'],
    ['Set up Git before the assets pile up', 'Images and audio are big files, so get Git LFS going from the start.'],
    ['Prototype with gray boxes', 'Spend a day or two on a single mechanic and see whether it feels good.'],
    ['Get someone else to play it', 'If they get bored quickly, change the idea now, because pretty art won\'t save it.'],
    ['Finish one level completely', 'Include the sound and the menu, so you know how long a level really takes you.'],
  ],
  tips: [
    'Use an existing engine, unless you\'re more interested in building engines than games.',
    'Put the open world or MMO dream aside for now, since even big studios need years for those.',
    'Use free assets while prototyping, because you\'ll probably replace all of the art anyway.',
  ],
  stages: [
    {
      title: 'Engine & language',
      quest: 'Remake Pong or Breakout and really finish it, including the menu, score, sound and game over screen.',
      topics: {
        'Memilih engine': ['Choosing an engine', 'Unity uses C#, Unreal uses C++ and Blueprint, and Godot uses GDScript or C#. Any of them is fine to start with.'],
        'Bahasa engine-mu': ['Your engine\'s language', 'Get good with classes, events, collections and how the language handles memory.'],
        'Game loop': ['The game loop', 'Each frame your game reads input, works everything out and draws. Know how fixed and variable updates differ too.'],
        'Delta time': ['Delta time', 'Remember position += speed × deltaTime, so things move equally fast on quick and slow computers.'],
        'Scene & component': ['Scenes & components', 'Build objects from small components you can reuse, and save them as prefabs.'],
      },
    },
    {
      title: 'Math & physics',
      desc: 'You won\'t need all of math, but the bits below will come up every day.',
      quest: 'Make an enemy that can only see the player within 90 degrees in front of it, using the dot product.',
      topics: {
        'Vektor': ['Vectors', 'Direction, distance and what an enemy can see all come from vectors, so get used to normalizing and dot products.'],
        'Rumus harian': ['Everyday formulas', 'direction = (target − position).normalized, and lerp(a, b, t) = a + (b − a) × t. You\'ll keep writing these two.'],
        'Collision & physics': ['Collision & physics', 'Know when to use a collider, a trigger or a raycast, and set up layers so unrelated things don\'t collide.'],
        'Rotasi': ['Rotation', 'Euler angles are easy to read but can hit gimbal lock, which is why engines store quaternions.'],
        'Kurva & noise': ['Curves & noise', 'Easing makes movement look natural, and Perlin noise is often used to generate random worlds.'],
      },
    },
    {
      title: 'Gameplay & feel',
      quest: 'Take your Pong, add shake, particles and sound when the ball hits, and compare it with the old version.',
      topics: {
        'Core loop': ['Core loop', 'Think about what the player does, what they get for it and why they\'d do it again.'],
        'Game feel': ['Game feel', 'Try screen shake, hit stop or coyote time, since small touches like these make a game feel good to play.'],
        'State machine': ['State machines', 'Use them for a character that\'s idle, running or jumping, so you don\'t drown in if statements.'],
        'AI musuh': ['Enemy AI', 'A* finds the way and behavior trees make decisions. Let enemies miss now and then so it feels fair.'],
        'UI & audio': ['UI & audio', 'Make the HUD readable at a glance, and add a sound to each action so players know it registered.'],
      },
    },
    {
      title: 'Performance & architecture',
      quest: 'Spawn 1,000 enemies at once, find out what\'s slowing you down, and work until it holds 60 FPS.',
      topics: {
        'Frame budget': ['Frame budgets', 'At 30 FPS you get 33.3 ms per frame, at 60 FPS only 16.6 ms, and at 120 FPS just 8.3 ms.'],
        'Profiling': ['Profiling', 'Find out whether the CPU or the GPU is struggling before you change anything.'],
        'Object pooling': ['Object pooling', 'Keep used bullets around and reuse them, so the game doesn\'t hitch right in the middle of the action.'],
        'Pola arsitektur': ['Architecture patterns', 'An event bus and separate data keep the code easy to change, and it helps to plan the save system early.'],
        'Rendering & shader': ['Rendering & shaders', 'Understand draw calls and batching, then write one simple shader so they stop being scary.'],
      },
    },
    {
      title: 'Release',
      quest: 'Join a game jam and put the result on itch.io, even if you think it\'s bad.',
      topics: {
        'Playtest': ['Playtesting', 'Watch people play and resist the urge to help, then note where they get confused.'],
        'Version control aset': ['Version control for assets', 'Git LFS is enough for a small team, while many big studios use Perforce.'],
        'Build multi-platform': ['Multi-platform builds', 'Each platform has its own resolutions, controls and rules, so try those builds long before release day.'],
        'Multiplayer': ['Multiplayer', 'Fun but hard, since you have to deal with lag, cheating and syncing. Save it for a later game.'],
        'Bisnis & lisensi': ['Business & licensing', 'Put your store page up early to collect wishlists, and check the license on every asset you use.'],
      },
    },
  ],
  ai: {
    give: ['Helper scripts for the editor', 'Placeholder assets', 'Explaining math and shaders'],
    keep: ['Feeling whether it\'s fun', 'Setting the art direction', 'Checking asset licenses'],
  },
  boss: {
    title: 'Release one small game',
    desc: 'Five minutes long is fine, as long as a stranger can play it to the end.',
    req: [
      'Playable from menu to ending without a crash',
      'A steady 60 FPS on an ordinary laptop',
      'Played by at least ten people',
      'Available on itch.io or another store',
    ],
  },
}
