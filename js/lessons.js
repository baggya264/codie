/* =========================================================
   Codiee Curriculum — 5 Realms × 3 Animated Quests = 15 Quests
   HTML • CSS • Python • Java • PHP
   ========================================================= */
window.CodieeData = {
  realms: [
    {
      id: 'html',
      name: 'HTML Blueprint Forge',
      lang: 'HTML',
      category: 'web',
      icon: '🧱',
      color: '#fb923c',
      tagline: 'Snap glowing tags together to build living web pages with X-Ray Tag Vision.'
    },
    {
      id: 'css',
      name: 'CSS Style Studio',
      lang: 'CSS',
      category: 'web',
      icon: '🎨',
      color: '#38bdf8',
      tagline: 'Cast color, glow, Flexbox & motion spells to rescue Space Cat and power energy orbs!'
    },
    {
      id: 'python',
      name: 'Python Robo-Logic Lab',
      lang: 'Python',
      category: 'logic',
      icon: '🐍',
      color: '#34d399',
      tagline: 'Program Codiee Bot across neon grids using real Python variables, loops & if-decisions!'
    },
    {
      id: 'java',
      name: 'Java Object Factory',
      lang: 'Java',
      category: 'logic',
      icon: '☕',
      color: '#f472b6',
      tagline: 'Design strongly-typed blueprints and manufacture live animated robots on the conveyor!'
    },
    {
      id: 'php',
      name: 'PHP Server Kitchen',
      lang: 'PHP',
      category: 'logic',
      icon: '🐘',
      color: '#a78bfa',
      tagline: 'Cook dynamic server responses with $variables, gates & loops as glowing packets fly to the browser!'
    }
  ],

  lessons: [
    /* ===================== HTML (3 QUESTS) ===================== */
    {
      id: 'html-1',
      realm: 'html',
      engine: 'html',
      filename: 'hero.html',
      stageTitle: 'HTML Blueprint Forge — Live Browser',
      title: '1. Forge Your Space Hero',
      xp: 100,
      badge: { icon: '🧱', name: 'Tag Builder', desc: 'Forged your first HTML heading & paragraph' },
      story: 'HTML tags are like glowing LEGO bricks! Wrap a title in <h1>...</h1> and a mission intro in <p>...</p> to assemble your first web page.',
      conceptTitle: 'The Tag Sandwich: Opening Tag + Content + Closing Tag',
      conceptParts: ['<h1>', 'Hello Space!', '</h1>', '→', '🧱 Big Heading'],
      starterCode: `<!-- Add your <h1> title and <p> story below! -->\n<h1>Welcome to Codiee</h1>\n`,
      blocks: ['<h1>Space Explorer</h1>', '<p>Ready to code and play!</p>'],
      hint: 'Keep your <h1> tag and add a paragraph underneath like: <p>Ready for blast off!</p>',
      solution: `<h1>Space Explorer</h1>\n<p>Ready to learn coding with Codiee!</p>`,
      objectives: [
        'Add an <h1> heading with text',
        'Add a <p> paragraph with text'
      ],
      validate(area) {
        const h1 = area.querySelector('h1');
        const p = area.querySelector('p');
        return [
          { label: 'Has an <h1> heading with text', ok: !!(h1 && h1.textContent.trim().length > 0) },
          { label: 'Has a <p> paragraph with text', ok: !!(p && p.textContent.trim().length > 0) }
        ];
      }
    },
    {
      id: 'html-2',
      realm: 'html',
      engine: 'html',
      filename: 'launch.html',
      stageTitle: 'HTML Blueprint Forge — Clickable Controls',
      title: '2. Build a Launch Button',
      xp: 120,
      badge: { icon: '🚀', name: 'Button Crafter', desc: 'Created an interactive HTML button' },
      story: 'Every cool web game needs clickable controls! Add a heading <h2> and a clickable <button> — then click your button right inside the preview!',
      conceptTitle: 'Interactive Elements: <button> reacts to user clicks',
      conceptParts: ['<button>', '🚀 Launch!', '</button>', '→', '🖱️ Clickable UI'],
      starterCode: `<h2>Rocket Control Deck</h2>\n<!-- Add a <button> below! -->\n`,
      blocks: ['<h2>Rocket Control Deck</h2>', '<button>🚀 Launch Rocket</button>', '<p>Engines armed!</p>'],
      hint: 'Write <button>🚀 Launch Rocket</button> and run it, then click the button on the right!',
      solution: `<h2>Rocket Control Deck</h2>\n<p>All systems are glowing green!</p>\n<button>🚀 Launch Rocket</button>`,
      objectives: [
        'Include an <h2> subheading',
        'Create a clickable <button> with label text'
      ],
      validate(area) {
        const h2 = area.querySelector('h2');
        const btn = area.querySelector('button');
        return [
          { label: 'Has an <h2> heading', ok: !!(h2 && h2.textContent.trim().length > 0) },
          { label: 'Has a clickable <button>', ok: !!(btn && btn.textContent.trim().length > 0) }
        ];
      }
    },
    {
      id: 'html-3',
      realm: 'html',
      engine: 'html',
      filename: 'checklist.html',
      stageTitle: 'HTML Blueprint Forge — Nested Lists',
      title: '3. Mission Backpack List',
      xp: 140,
      badge: { icon: '🎒', name: 'DOM Architect', desc: 'Mastered nested HTML lists (<ul> + <li>)' },
      story: 'Tags can live INSIDE other tags! Put at least 3 <li> items inside a <ul> container to pack Codiee’s mission checklist. Try toggling X-Ray Tags!',
      conceptTitle: 'Nesting: <ul> holds multiple <li> items inside it',
      conceptParts: ['<ul>', '<li>Item 1</li>', '<li>Item 2</li>', '</ul>'],
      starterCode: `<h2>Mission Pack</h2>\n<ul>\n  <li>Space Helmet</li>\n</ul>`,
      blocks: ['<li>Laser Snacks</li>', '<li>Jetpack</li>', '<li>Code Map</li>'],
      hint: 'Add 2 more <li>...</li> lines inside the <ul> ... </ul> block so there are at least 3 list items.',
      solution: `<h2>Mission Pack</h2>\n<ul>\n  <li>Space Helmet</li>\n  <li>Jetpack</li>\n  <li>Laser Snacks</li>\n</ul>`,
      objectives: [
        'Use a <ul> list container',
        'Nest at least 3 <li> items inside <ul>'
      ],
      validate(area) {
        const ul = area.querySelector('ul');
        const items = ul ? Array.from(ul.querySelectorAll('li')).filter((li) => li.textContent.trim().length > 0) : [];
        return [
          { label: 'Has a <ul> container', ok: !!ul },
          { label: `Has at least 3 <li> items (${items.length}/3)`, ok: items.length >= 3 }
        ];
      }
    },

    /* ===================== CSS (3 QUESTS) ===================== */
    {
      id: 'css-1',
      realm: 'css',
      engine: 'css',
      filename: 'shield.css',
      stageTitle: 'CSS Style Studio — Crystal Shield',
      title: '1. Paint & Glow the Shield',
      xp: 100,
      badge: { icon: '🎨', name: 'Style Wizard', desc: 'Styled an element with CSS colors & curves' },
      story: 'CSS is the magic paint brush of the web! Give Codiee’s shield a vibrant background color and rounded corners with border-radius.',
      conceptTitle: 'CSS Rule = property: value;',
      conceptParts: ['background:', 'purple;', 'border-radius:', '24px;'],
      config: { mode: 'shield' },
      starterCode: `.shield {\n  background: #334155;\n  border-radius: 4px;\n}`,
      blocks: ['background: linear-gradient(135deg, #8b5cf6, #ec4899);', 'border-radius: 28px;', 'color: white;', 'box-shadow: 0 0 30px #38bdf8;'],
      hint: 'Change background to any color/gradient (not #334155) and set border-radius to 20px or bigger!',
      solution: `.shield {\n  background: linear-gradient(135deg, #8b5cf6, #ec4899);\n  border-radius: 28px;\n  color: #ffffff;\n  box-shadow: 0 0 30px #38bdf8;\n}`,
      objectives: [
        'Set a custom background color or gradient',
        'Round corners with border-radius >= 16px'
      ],
      validate(props) {
        const bg = props['background'] || props['background-color'] || '';
        const rad = parseInt(props['border-radius'] || '0', 10);
        return [
          { label: 'Applied a new background color/gradient', ok: bg.length > 0 && bg !== '#334155' },
          { label: 'Set border-radius to 16px or more', ok: rad >= 16 }
        ];
      }
    },
    {
      id: 'css-2',
      realm: 'css',
      engine: 'css',
      filename: 'rescue.css',
      stageTitle: 'CSS Style Studio — Flexbox Space Cat Rescue',
      title: '2. Rescue Space Cat (Flexbox!)',
      xp: 140,
      badge: { icon: '🐱', name: 'Flexbox Pilot', desc: 'Guided Space Cat onto the Warp Pad' },
      story: 'Space Cat is stuck in the top-left corner! Turn on Flexbox (display: flex;) and center Space Cat horizontally AND vertically right onto the glowing Warp Pad!',
      conceptTitle: 'Flexbox Centers Anything in 3 Lines',
      conceptParts: ['display: flex;', 'justify-content: center;', 'align-items: center;'],
      config: { mode: 'flex-cat' },
      starterCode: `.arena {\n  display: flex;\n  /* Center horizontally and vertically! */\n}`,
      blocks: ['display: flex;', 'justify-content: center;', 'align-items: center;'],
      hint: 'Add both justify-content: center; and align-items: center; inside .arena { ... }',
      solution: `.arena {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
      objectives: [
        'Enable display: flex',
        'Center horizontally with justify-content: center',
        'Center vertically with align-items: center'
      ],
      validate(props) {
        return [
          { label: 'display: flex enabled', ok: props['display'] === 'flex' },
          { label: 'justify-content: center', ok: props['justify-content'] === 'center' },
          { label: 'align-items: center', ok: props['align-items'] === 'center' }
        ];
      }
    },
    {
      id: 'css-3',
      realm: 'css',
      engine: 'css',
      filename: 'orbs.css',
      stageTitle: 'CSS Style Studio — Energy Orbs',
      title: '3. Spacing & Transform Magic',
      xp: 150,
      badge: { icon: '✨', name: 'Motion Master', desc: 'Powered up energy orbs with gap & transform' },
      story: 'The three Energy Orbs are squished together! Give them breathing room with gap (e.g. 24px) and charge them up with transform (like scale(1.15) or rotate(12deg)).',
      conceptTitle: 'Layout + Motion: gap spaces items, transform scales/rotates',
      conceptParts: ['gap: 24px;', '+', 'transform: scale(1.15);', '→', '⚡ Charged Orbs'],
      config: { mode: 'orbs' },
      starterCode: `.orbs {\n  gap: 0px;\n}`,
      blocks: ['gap: 24px;', 'transform: scale(1.18);', 'transform: rotate(15deg) scale(1.1);'],
      hint: 'Set gap: 24px; and add transform: scale(1.15); inside .orbs { ... }',
      solution: `.orbs {\n  gap: 28px;\n  transform: scale(1.18) rotate(8deg);\n}`,
      objectives: [
        'Space orbs apart with gap >= 16px',
        'Apply a CSS transform (scale or rotate)'
      ],
      validate(props) {
        const gap = parseInt(props['gap'] || '0', 10);
        const tr = props['transform'] || '';
        return [
          { label: 'Added gap >= 16px', ok: gap >= 16 },
          { label: 'Applied transform (scale / rotate)', ok: /(scale|rotate|translate)/i.test(tr) }
        ];
      }
    },

    /* ===================== PYTHON (3 QUESTS) ===================== */
    {
      id: 'py-1',
      realm: 'python',
      engine: 'python',
      filename: 'bot_intro.py',
      stageTitle: 'Python Robo-Logic Lab — Variables & Movement',
      title: '1. Wake Up Codiee Bot',
      xp: 110,
      badge: { icon: '🐍', name: 'Python Rookie', desc: 'Stored a variable, printed, and moved Codiee Bot' },
      story: 'Python reads almost like English! Save your name in a variable, print a greeting, and call move() twice to collect the star and reach the portal!',
      conceptTitle: 'Variables store data in the Memory Box; functions run actions',
      conceptParts: ['hero = "Nova"', '→', 'print(hero)', '→', 'move() 🤖'],
      config: {
        start: { r: 2, c: 1, dir: 0 },
        goal: '2,3',
        stars: ['2,2'],
        walls: ['1,1', '1,2', '1,3', '3,1', '3,2', '3,3']
      },
      starterCode: `# 1. Store your hero name\nhero = "Nova"\nprint("Go " + hero)\n\n# 2. Move twice to reach the portal!\nmove()\n`,
      blocks: ['hero = "Codiee"', 'print("Hello " + hero)', 'move()'],
      hint: 'Add one more move() on the last line so Codiee Bot walks from the star into the purple portal!',
      solution: `hero = "Nova"\nprint("Go " + hero)\nmove()\nmove()`,
      objectives: [
        'Create a variable (e.g. hero = "Nova")',
        'Use print(...) to output a message',
        'Collect the ⭐ and reach the 🌀 portal'
      ],
      validate(res) {
        return [
          { label: 'Stored at least 1 variable in Memory Box', ok: Object.keys(res.vars).length > 0 },
          { label: 'Printed a message with print()', ok: res.prints.length > 0 },
          { label: 'Collected ⭐ & reached the 🌀 portal', ok: res.collectedAllStars && res.reachedGoal }
        ];
      }
    },
    {
      id: 'py-2',
      realm: 'python',
      engine: 'python',
      filename: 'star_bridge.py',
      stageTitle: 'Python Robo-Logic Lab — For Loops',
      title: '2. Turbo Bridge with a Loop',
      xp: 140,
      badge: { icon: '🔁', name: 'Loop Legend', desc: 'Cleared Star Bridge using a Python for loop' },
      story: 'Writing move() four times is tiring! Coders use loops to repeat actions cleanly. Write a for loop: for i in range(4): and indent move() underneath!',
      conceptTitle: 'A For-Loop repeats indented code automatically',
      conceptParts: ['for i in range(4):', '→', '  move()', '→', '🤖 × 4 Steps!'],
      config: {
        start: { r: 2, c: 0, dir: 0 },
        goal: '2,4',
        stars: ['2,1', '2,2', '2,3'],
        walls: ['1,0', '1,1', '1,2', '1,3', '1,4', '3,0', '3,1', '3,2', '3,3', '3,4']
      },
      starterCode: `# Repeat move() 4 times using a for loop!\nfor i in range(2):\n  move()\n`,
      blocks: ['for i in range(4):', '  move()', 'print("Bridge cleared!")'],
      hint: 'Change range(2) to range(4) so Codiee Bot takes 4 steps across all 3 stars right into the portal!',
      solution: `for i in range(4):\n  move()\nprint("Star bridge cleared!")`,
      objectives: [
        'Use a Python for ... in range(...) loop',
        'Collect all 3 ⭐ stars and enter the 🌀 portal'
      ],
      validate(res) {
        return [
          { label: 'Used a for loop', ok: res.usedLoop },
          { label: 'Collected all 3 stars', ok: res.collectedAllStars },
          { label: 'Reached the 🌀 portal', ok: res.reachedGoal }
        ];
      }
    },
    {
      id: 'py-3',
      realm: 'python',
      engine: 'python',
      filename: 'plasma_gate.py',
      stageTitle: 'Python Robo-Logic Lab — If Decisions',
      title: '3. Unlock the Plasma Gate',
      xp: 160,
      badge: { icon: '🧠', name: 'Logic Commander', desc: 'Used Python if-conditions to unlock a laser gate' },
      story: 'A locked 🔒 Plasma Gate blocks the portal! Set energy = 80, write an if energy >= 50: check that calls unlock_gate(), then loop 3 steps to victory!',
      conceptTitle: 'Smart Decisions: if condition is True → run indented code',
      conceptParts: ['energy = 80', '→', 'if energy >= 50:', '→', '🔓 unlock_gate()'],
      config: {
        start: { r: 2, c: 1, dir: 0 },
        goal: '2,4',
        stars: ['2,3'],
        gate: '2,2',
        walls: ['1,1', '1,2', '1,3', '1,4', '3,1', '3,2', '3,3', '3,4']
      },
      starterCode: `energy = 80\n\nif energy >= 50:\n  # Call unlock_gate() here!\n  print("Checking gate...")\n\nfor i in range(3):\n  move()\n`,
      blocks: ['  unlock_gate()', 'energy = 80', 'if energy >= 50:', 'for i in range(3):\n  move()'],
      hint: 'Add   unlock_gate() (indented with 2 spaces!) right inside the if energy >= 50: block.',
      solution: `energy = 80\n\nif energy >= 50:\n  unlock_gate()\n  print("Gate open!")\n\nfor i in range(3):\n  move()`,
      objectives: [
        'Use an if condition in Python',
        'Unlock the 🔒 Plasma Gate',
        'Reach the 🌀 portal with the star'
      ],
      validate(res) {
        return [
          { label: 'Used an if decision', ok: res.usedIf },
          { label: 'Unlocked the Plasma Gate', ok: res.gateUnlocked },
          { label: 'Collected ⭐ & reached 🌀 portal', ok: res.collectedAllStars && res.reachedGoal }
        ];
      }
    },

    /* ===================== JAVA (3 QUESTS) ===================== */
    {
      id: 'java-1',
      realm: 'java',
      engine: 'java',
      filename: 'RobotParts.java',
      stageTitle: 'Java Object Factory — Typed Robot Parts',
      title: '1. Bolt On Typed Parts',
      xp: 110,
      badge: { icon: '☕', name: 'Java Smith', desc: 'Declared strongly-typed Java variables' },
      story: 'Java loves precision! Every variable has a strict type: String for text, int for whole numbers, boolean for true/false. Declare all 3 to assemble your bot!',
      conceptTitle: 'Java Strict Types: Type name = value;',
      conceptParts: ['String name = "Bolt";', 'int power = 95;', 'boolean turbo = true;'],
      starterCode: `// Declare String name, int power, and boolean turbo!\nString name = "Sparky";\nint power = 90;\n`,
      blocks: ['String name = "Astro";', 'int power = 95;', 'boolean turbo = true;', 'System.out.println("Bot ready!");'],
      hint: 'Add boolean turbo = true; (with a semicolon at the end!) to activate turbo mode on your robot!',
      solution: `String name = "Astro";\nint power = 95;\nboolean turbo = true;\nSystem.out.println("Bot " + name + " ready!");`,
      objectives: [
        'Declare a String variable',
        'Declare an int variable',
        'Declare a boolean variable (try turbo = true;)'
      ],
      validate(info) {
        const types = Object.values(info.types);
        return [
          { label: 'Declared a String variable', ok: types.includes('String') },
          { label: 'Declared an int variable', ok: types.includes('int') },
          { label: 'Declared a boolean variable', ok: types.includes('boolean') }
        ];
      }
    },
    {
      id: 'java-2',
      realm: 'java',
      engine: 'java',
      filename: 'HeroBot.java',
      stageTitle: 'Java Object Factory — Blueprint Class',
      title: '2. Design a Class Blueprint',
      xp: 140,
      badge: { icon: '📐', name: 'Class Architect', desc: 'Created a Java class with a custom method' },
      story: 'In Java, a class is a factory blueprint! Create a class named HeroBot, give it a String name, and teach it an action method like void boost()!',
      conceptTitle: 'A Class bundles data (fields) + actions (methods)',
      conceptParts: ['class HeroBot {', 'String name;', 'void boost() {}', '}'],
      starterCode: `class HeroBot {\n  String name = "Nova";\n  int speed = 100;\n  // Add a void boost() method below!\n}\n`,
      blocks: ['void boost() {\n    System.out.println("Turbo boost!");\n  }', 'int power = 100;'],
      hint: 'Inside class HeroBot { ... }, add: void boost() { System.out.println("Zoom!"); }',
      solution: `class HeroBot {\n  String name = "Nova";\n  int speed = 100;\n  void boost() {\n    System.out.println("Hyper boost!");\n  }\n}`,
      objectives: [
        'Define class HeroBot',
        'Include at least one typed field',
        'Add a void method (e.g. void boost())'
      ],
      validate(info) {
        return [
          { label: 'Defined class HeroBot', ok: info.className === 'HeroBot' },
          { label: 'Added at least 1 typed field', ok: Object.keys(info.vars).length >= 1 },
          { label: 'Defined a void method inside class', ok: info.methods.length >= 1 }
        ];
      }
    },
    {
      id: 'java-3',
      realm: 'java',
      engine: 'java',
      filename: 'LaunchBay.java',
      stageTitle: 'Java Object Factory — Spawn & Launch',
      title: '3. Spawn Object & Blast Off!',
      xp: 160,
      badge: { icon: '🤖', name: 'OOP Commander', desc: 'Instantiated a Java object and called its method' },
      story: 'Time to stamp a real robot from the blueprint! Use new Robot(), call bot.launch();, and print a launch message with System.out.println(...)!',
      conceptTitle: 'new Robot() creates a live object from the blueprint',
      conceptParts: ['Robot bot = new Robot();', '→', 'bot.launch();', '→', '🚀 Blast Off!'],
      starterCode: `class Robot {\n  String name = "Titan";\n  void launch() {}\n}\n\nRobot bot = new Robot();\n// Call bot.launch(); and System.out.println(...);\n`,
      blocks: ['bot.launch();', 'System.out.println("3.. 2.. 1.. Liftoff!");'],
      hint: 'Add both bot.launch(); and System.out.println("Liftoff!"); at the bottom!',
      solution: `class Robot {\n  String name = "Titan";\n  void launch() {}\n}\n\nRobot bot = new Robot();\nbot.launch();\nSystem.out.println("Liftoff for " + name + "!");`,
      objectives: [
        'Instantiate an object with new Robot()',
        'Call a method like bot.launch();',
        'Print a message with System.out.println(...);'
      ],
      validate(info) {
        return [
          { label: 'Created object using new ...()', ok: info.instantiated },
          { label: 'Called an object method (bot.launch();)', ok: info.calls.length > 0 },
          { label: 'Printed with System.out.println()', ok: info.prints.length > 0 }
        ];
      }
    },

    /* ===================== PHP (3 QUESTS) ===================== */
    {
      id: 'php-1',
      realm: 'php',
      engine: 'php',
      filename: 'welcome.php',
      stageTitle: 'PHP Server Kitchen — Dynamic Greeting',
      title: '1. Serve a Dynamic Greeting',
      xp: 110,
      badge: { icon: '🐘', name: 'Server Chef', desc: 'Cooked your first dynamic PHP response' },
      story: 'PHP runs on the server before the web page reaches your browser! Start with <?php, store your name in $student, and use echo to send a custom greeting!',
      conceptTitle: 'PHP variables always start with $ and echo sends HTML',
      conceptParts: ['<?php', '$student = "Maya";', 'echo "Hi " . $student;', '→', '📦 Browser'],
      starterCode: `<?php\n$student = "Maya";\n// Use echo to greet $student!\n?>`,
      blocks: ['echo "<h1>Welcome, " . $student . "!</h1>";', '$student = "Alex";', 'echo "<p>Codiee Server Online!</p>";'],
      hint: 'Add echo "Welcome, " . $student . "!"; inside <?php ... ?> and watch the packet fly to the browser!',
      solution: `<?php\n$student = "Maya";\necho "<h1>Welcome, " . $student . "!</h1>";\necho "<p>Your PHP server is live! 🚀</p>";\n?>`,
      objectives: [
        'Open with <?php',
        'Create a $variable (like $student)',
        'Send output to browser with echo'
      ],
      validate(parsed) {
        return [
          { label: 'Starts with <?php tag', ok: parsed.hasOpenTag },
          { label: 'Defined at least one $variable', ok: Object.keys(parsed.vars).length > 0 },
          { label: 'Sent output with echo', ok: parsed.outputs.length > 0 }
        ];
      }
    },
    {
      id: 'php-2',
      realm: 'php',
      engine: 'php',
      filename: 'vip_gate.php',
      stageTitle: 'PHP Server Kitchen — Smart Access Gate',
      title: '2. Build a VIP Server Gate',
      xp: 140,
      badge: { icon: '🔐', name: 'Backend Guardian', desc: 'Built a conditional PHP server check' },
      story: 'Servers make smart security decisions! Set $level = 7; and write an if ($level >= 5) check that echoes a VIP Pass unlocked message to the browser!',
      conceptTitle: 'Server Logic decides what HTML the browser receives',
      conceptParts: ['$level = 7;', '→', 'if ($level >= 5)', '→', '🎟️ VIP Access!'],
      starterCode: `<?php\n$level = 7;\n\nif ($level >= 5) {\n  // Echo VIP Unlocked message!\n} else {\n  echo "Keep leveling up!";\n}\n?>`,
      blocks: ['echo "🌟 VIP Club Unlocked!";', '$level = 7;', 'if ($level >= 5) {'],
      hint: 'Put echo "🌟 VIP Club Unlocked!"; inside the if ($level >= 5) { ... } block!',
      solution: `<?php\n$level = 7;\n\nif ($level >= 5) {\n  echo "🌟 VIP Club Unlocked! Welcome Level " . $level;\n} else {\n  echo "Keep leveling up!";\n}\n?>`,
      objectives: [
        'Define $level variable',
        'Use an if ($level >= 5) check',
        'Echo a VIP unlocked response'
      ],
      validate(parsed) {
        return [
          { label: 'Defined $level variable', ok: 'level' in parsed.vars },
          { label: 'Used PHP if (...) condition', ok: parsed.usedIf },
          { label: 'Echoed dynamic response to browser', ok: parsed.outputs.length > 0 }
        ];
      }
    },
    {
      id: 'php-3',
      realm: 'php',
      engine: 'php',
      filename: 'potions.php',
      stageTitle: 'PHP Server Kitchen — Dynamic Array Loop',
      title: '3. Auto-Generate a Shop Menu',
      xp: 160,
      badge: { icon: '🧪', name: 'Full-Stack Wizard', desc: 'Generated dynamic HTML with PHP arrays & foreach' },
      story: 'Real websites generate menus from lists automatically! Create an array $potions = ["Speed", "Glow", "Shield"]; and use foreach to echo every item!',
      conceptTitle: 'foreach loops through every item in a PHP array',
      conceptParts: ['$potions = [...];', '→', 'foreach ($potions as $p)', '→', '✨ 3 Menu Cards'],
      starterCode: `<?php\n$potions = ["⚡ Speed Brew", "🛡️ Neon Shield", "🌟 Star Elixir"];\n\n// Loop with foreach and echo each $p!\n?>`,
      blocks: ['foreach ($potions as $p) {\n  echo "<div>🧪 " . $p . "</div>";\n}'],
      hint: 'Add: foreach ($potions as $p) { echo "<div>🧪 " . $p . "</div>"; }',
      solution: `<?php\n$potions = ["⚡ Speed Brew", "🛡️ Neon Shield", "🌟 Star Elixir"];\n\nforeach ($potions as $p) {\n  echo "<div>🧪 " . $p . "</div>";\n}\n?>`,
      objectives: [
        'Define a PHP array (e.g. $potions = [...];)',
        'Loop over it with foreach',
        'Echo at least 3 items to the browser'
      ],
      validate(parsed) {
        return [
          { label: 'Created a PHP array', ok: Object.keys(parsed.arrays).length > 0 },
          { label: 'Used a foreach loop', ok: parsed.usedForeach },
          { label: `Echoed 3+ items (${parsed.outputs.length}/3)`, ok: parsed.outputs.length >= 3 }
        ];
      }
    }
  ],

  sandboxPresets: {
    web: {
      file: 'creative-lab.html',
      title: 'Live HTML + Inline Style Canvas',
      presets: [
        `<h1>🚀 Codiee Space Card</h1>\n<p>Edit anything here and watch it spring to life!</p>\n<button>✨ Spark Boost</button>\n<ul>\n  <li>HTML Builds Structure</li>\n  <li>CSS Adds Style &amp; Motion</li>\n  <li>You Are The Creator!</li>\n</ul>`,
        `<h2>🎮 Pixel Quest Menu</h2>\n<p>Choose your adventure:</p>\n<button>⚔️ Start Adventure</button>\n<button>🧪 Potion Lab</button>`
      ]
    },
    python: {
      file: 'robo_sandbox.py',
      title: 'Python Robo-Logic Free Arena',
      presets: [
        `name = "Codiee"\nprint("Launching " + name)\nfor i in range(4):\n  move()\nprint("Mission done!")`,
        `energy = 99\nprint("Energy level:")\nprint(energy)\nif energy >= 50:\n  move()\n  move()\n  turn_right()\n  move()`
      ]
    },
    java: {
      file: 'FactorySandbox.java',
      title: 'Java Object Factory Sandbox',
      presets: [
        `class CyberCat {\n  String name = "Pixel";\n  int power = 999;\n  boolean turbo = true;\n  void boost() {}\n}\n\nCyberCat bot = new CyberCat();\nbot.boost();\nSystem.out.println("Spawned " + name + "!");`,
        `class StarDrone {\n  String name = "Orbit-7";\n  int speed = 420;\n  void launch() {}\n}\n\nStarDrone d = new StarDrone();\nd.launch();\nSystem.out.println("Orbit-7 flying!");`
      ]
    },
    php: {
      file: 'kitchen_sandbox.php',
      title: 'PHP Server Kitchen Sandbox',
      presets: [
        `<?php\n$coder = "Superstar";\n$skills = ["HTML", "CSS", "Python", "Java", "PHP"];\necho "<h3>👋 Hello " . $coder . "!</h3>";\nforeach ($skills as $s) {\n  echo "<div>✨ Learned: " . $s . "</div>";\n}\n?>`,
        `<?php\n$score = 120;\nif ($score >= 100) {\n  echo "<h2>🏆 High Score Champion!</h2>";\n} else {\n  echo "<p>Keep playing!</p>";\n}\n?>`
      ]
    }
  }
};
