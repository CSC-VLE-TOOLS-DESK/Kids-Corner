## v3.12 - Phonics side by side, one lady voice
- A to Z Phonics (Class and flash cards): the big letter is on the left, the big picture and the word are on the right (Apple with a yellow A). Same for the Hindi letters.
- A lady (female) voice reads Tables, Tables Quiz, Lessons and the Class. If the computer has only a male voice the pitch is raised so it sounds like a lady teacher.

## v3.11 - Every card has a picture icon
- Class cards KG, UKG, Class 3, 4, 5 now have pictures (penguin for KG, your UKG and Class 3 pictures; Class 4 and 5 made from the Class 3 picture with a new number).
- Subject cards: Maths, English, Hindi have candy picture badges; EVS = flower pot, GK = flag, Art = colour wheel.
- Category tiles (Picture Games, Classroom, Quiz Games, Lessons, Tables, Stories) have pictures instead of emoji.
- Lesson / quiz / class cards redesigned: coloured top with a floating picture, class tag with its picture, kind badge (lesson, game, class) as a picture, chips, bigger Watch / Play button.
- Every lesson has its own picture. 29 animal cut-outs (an-*.webp) are in assets/kids for animal lessons and games.
- Steps (Watch, Play, Practice, Win stars) and the parents box use pictures.

# Changelog

## v3.10
- Colourful 3D header. Each menu link (Home, Subjects, Picture Games, Lessons...) has its own candy colour with gloss, a thick edge, lift on hover and press-down on click. Theme is purple, Back is blue, Chat with Us is green, SevaSphere is yellow. The page you are on is pressed in with a ring. Same header on every page, also on phones. Change colours with --hc (face) and --he (edge) in assets/css/kc3d.css, section 6.

## v3.9
- Candy 3D buttons everywhere, same feel as SevaSphere. Every button, tab, filter pill, subject tile, quiz answer, table row, Play/Watch button, footer icon, nav link and the Golu helper now lifts with a thicker edge on hover, sinks when pressed, and shows a soft click ripple. Solid buttons get a gloss. Lesson, game and picture cards lift and tilt toward the mouse and their picture pops forward.
- Touch screens: no sticky hover, the press-down still works. "Reduce motion" in the system settings turns it all off.
- Files: new assets/css/kc3d.css and assets/js/kc3d.js, linked at the end of the head in every page (index, category, lesson, tables, tables-quiz, story-chat, games, about, contact, disclaimer, 404). Also built into offline/Kids_Corner_offline.html.

## v3.8
- Classroom mode for every lesson ("🏫 Join the class" on each lesson, a "🏫 Class" card for every lesson, and a Classroom category). A blackboard shows the letter, Kiki and Miki welcome the class and the boy and girl sit at their desks. The voice says "Please read the letter on the board". Say it (microphone) or Tap it. Right: Good, Well done, Shabash, Accha and the next letter comes on the board. Wrong: Try again, Phir se koshish karen; after 3 tries the answer is told. Hint button, Skip, streak, progress and stars. Silent class mode (no sound) uses tapping. Files: assets/js/classroom.js.

## v3.7
- Footer links to the sister sites: SevaSphere Dictation and House Expense (SevaSphere now links back to Kids Corner and Dictation).

## v3.6
- Categories: the home page has a "Pick a category" hub (7 classes, 6 subjects, 5 more: Picture Games, Quiz Games, Lessons, Tables, Stories). Each opens category.html with all its cards. Class pages can be filtered by subject.
- Both sidebars are 3D (tilt with the mouse, buttons pop out) on the home page and on every category page. Sidebar buttons now open the category page.
- Back button on every page, and a Theme button (Light, Dark, Night, Ocean, Sunset, Forest, Candy) in the header. The choice is remembered.
- Golu, the helper chatbot, on every page: asks which lesson, game or class to practise, understands English, Hinglish and Hindi words, and opens the right category.

## v3.5
- New story game story-chat.html "Where is the Water?": a boy and a girl chat (different voices), with a picture for every place from the pot to the whole world, a path of places that lights up, English and Hindi, Auto story or Tap to play, slow or normal speed, and a laughing ending. Listed in the lessons under Class 2 GK.

## v3.4
- All 38 Picture Games (games.html) now use the same voice and Chintu: a girl reads each question ("Guess!" / "Pehchano!"), Chintu flies on his table and says Good, Well done, Shabash (Hindi: शाबाश, वाह) for a right answer, and Try again / Phir se koshish karo for a wrong one. Games without a quiz layout show Chintu on a table at the bottom left.

## v3.3
- Every lesson quiz (A to Z Phonics, Hindi, Colours, Numbers, Add, Body parts and all others) now has the same voice quiz: a girl reads the question ("Guess!" / "Pehchano!"), Chintu sits on a table and flies saying Good, Well done, Shabash, Marvel, Good job (Hindi lessons: शाबाश, वाह). Wrong answer: "Try again" or "Phir se koshish karo". Shared code: assets/js/quizfx.js.
- Answer cards use pictures on white cards instead of coloured backgrounds. Tables page sidebar and rows also use pictures.
- Flip cards show the picture on the back.

## v3.2
- New page tables-quiz.html: Tables 2 to 10 Quiz. A girl's voice reads each question, Chintu cheers a right answer (Well done, Shabash, Good, Marvel, Good job), a wrong answer plays "Try again". Learn tab shows each table with pictures.
- Class 1 icon = single child picture, Class 2 icon = two kids picture (sidebar and lesson cards).
- 3D sidebar: the panel tilts with the mouse and every button pops out on hover (assets/css/tilt3d.css, assets/js/tilt3d.js).
- Optional real Chintu voice: add assets/sounds/chintu-weldone.mp3, chintu-shabash.mp3, chintu-good.mp3, chintu-marvel.mp3, chintu-goodjob.mp3, chintu-tryagain.mp3. They play automatically instead of the computer voice.

## v3.1
- Home page shows all 38 picture games as the original picture cards (3D images, colours, stars). Each card opens its game.
- Lesson cards use pictures. Light theme always (no automatic dark mode).

## v3
- New site design from kids-corner-site.zip (header, hero, class sidebars, subjects, cards, footer with social links).
- 26 lessons and 26 quizzes for KG to Class 5 (assets/js/data.js), shown in the catalog.
- lesson.html: flip-card lessons with read-aloud, plus quiz games with stars.
- games.html: the 38 picture games for KG, UKG and Class 1.
- Added About, Contact and Disclaimer pages.

## v2
- Earlier home page, About, Contact, Disclaimer (replaced in v3).

## v1
- Kids Corner moved out of SevaSphere.
