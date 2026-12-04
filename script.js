(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const titleScreen = $("title-screen"), storyScreen = $("story-screen");
  const bg = $("background"), speakerEl = $("speaker"), dialogueEl = $("dialogue");
  const choicesEl = $("choice-area"), nextBtn = $("next-button");
  const characterLayer = $("character-layer"), propLayer = $("prop-layer");
  const music = $("music-player"), sfx = $("sfx-player");
  let queue = [], index = 0, current = null, musicEnabled = true, started = false;
  let sceneNumber = 1, screenMode = "title";

  const A = "Illustrations/", C = "characters/", B = "backgrounds/", M = "Music/", S = "Sounds/";
  const chars = {
    minako: {
      happy: C+"Minako_Happy_Smiling.png", excited: C+"Minako_Excited_Confident_Determined.png",
      surprised: C+"Minako_Surprised.png", affection: C+"Minako_Affectionate_Embarrassed.png"
    },
    wendoka: { normal:C+"Wendoka_Normal_Welcoming.png", annoyed:C+"Wendoka_Annoyed_Shouting.png", exasperated:C+"Wendoka_Exasperated.png" },
    dhruvik: { normal:C+"Dhruvik_Normal.png", angry:C+"Dhruvik_Angry_Shouting.png", panicked:C+"Dhruvik_Panicked.png" },
    bodoro: { neutral:C+"BODORO_Neutral_SlightlyConfused.png", smile:C+"BODORO_smiling_waving.png" },
    flametail: { normal:C+"Flametail_Normal_Advertising.png", excited:C+"Flametail_Excited.png", confused:C+"Flametail_Confused.png" },
    perry: { normal:C+"Perry_Normal.png", referee:C+"Perry_Refree_Disguise.png", agent:C+"Perry_Fedora_Action.png", thumbs:C+"Perry_ThumbsUp.png" }
  };
  const propFiles = {
    trophy:A+"ChampionshipTrophy.png", manga:A+"FlametailsMangaStack.png", bag:A+"SuspiciousEquipmentBag.png",
    remote:A+"RemoteControlWithRedButton.png", decoration:A+"BlinkingChristmasDecoration.png",
    baseball:A+"SignedBaseball.png", group:A+"ChristmasGroupPhotograph.png"
  };
  const say = (speaker, text, opts={}) => ({type:"line", speaker, text, ...opts});
  const pause = (opts={}) => ({type:"pause", ...opts});
  const choice = (prompt, options, correctId) => ({type:"choice", prompt, options, correctId});
  const endCard = (path, label) => ({type:"card", path, label});

  function setScene(background, cast=[], props=[], chapter=null, number=null) {
    if (background) bg.src = B + background;
    characterLayer.innerHTML = "";
    cast.forEach(({file, side="center", alt=""}) => {
      const img = document.createElement("img");
      img.className = "character " + side; img.src = file; img.alt = alt; characterLayer.appendChild(img);
    });
    propLayer.innerHTML = "";
    props.forEach(({file, side="center", width}) => {
      const img = document.createElement("img"); img.className = "prop "+side; img.src = file; img.alt = "";
      if (width) img.style.width = width; propLayer.appendChild(img);
    });
    if (chapter) $("chapter-label").textContent = chapter;
    if (number) { sceneNumber=number; $("scene-progress").textContent = `SCENE ${number} / 5`; }
  }
  function playMusic(file) {
    if (!musicEnabled) return;
    const wanted = M + file;
    if (music.src.endsWith(wanted)) return;
    music.src = wanted; music.volume = 0.38; music.play().catch(()=>{});
  }
  function playSfx(file) {
    sfx.src = S + file; sfx.currentTime = 0; sfx.volume = 0.75; sfx.play().catch(()=>{});
  }
  function line(speaker, text, cast, props, opts={}) {
    return say(speaker, text, {cast, props, ...opts});
  }
  function buildStory() {
    const q = [];
    const add = (...items) => q.push(...items);

    add(pause({setup:()=>{setScene("BG01.png",[{file:chars.wendoka.normal,side:"left"}],[{file:propFiles.trophy,side:"right",width:"13%"}],"THE CHRISTMAS TOURNAMENT",1);playMusic("bgm_christmas.mp3");}}));
    add(
      line("WENDOKA","Welcome, everyone, to the annual Christmas Baseball Tournament!",[{file:chars.wendoka.normal,side:"left"}]),
      line("WENDOKA","Today's event celebrates friendship, sportsmanship, and the wonderful spirit of Christmas!",[{file:chars.wendoka.normal,side:"left"}]),
      line("WENDOKA","And thanks to our generous sponsor, Flametail, this year's prize pool is bigger than ever!",[{file:chars.wendoka.normal,side:"left"}]),
      line("FLAMETAIL","That's right! And remember to check out my latest manga!",[{file:chars.flametail.normal,side:"right"}],[{file:propFiles.manga,side:"left",width:"18%"}]),
      line("FLAMETAIL","It has romance! Drama! Beautiful artwork! And absolutely no reason for it to be sold to minors!",[{file:chars.flametail.excited,side:"right"}]),
      line("WENDOKA","Please stop advertising during my opening speech.",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("FLAMETAIL","I'm literally paying for this event.",[{file:chars.flametail.normal,side:"right"}]),
      line("WENDOKA","...Please continue.",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("NARRATOR","[The crowd applauds awkwardly.]"),
      line("WENDOKA","Now, let's introduce our players!",[{file:chars.wendoka.normal,side:"left"}]),
      line("MINAKO AINO","HELLO, EVERYONE! THE FUTURE BASEBALL CHAMPION HAS ARRIVED!",[{file:chars.minako.excited,side:"right"}]),
      line("MINAKO AINO","My name is Minako Aino! Remember it! Because you'll be seeing it on the championship trophy!",[{file:chars.minako.happy,side:"right"}]),
      line("WENDOKA","And your teammate will be...",[{file:chars.wendoka.normal,side:"left"}]),
      line("WENDOKA","-Minako!",[{file:chars.wendoka.normal,side:"left"}]),
      line("MINAKO AINO","YOU! We're partners!",[{file:chars.minako.excited,side:"right"}]),
      line("-MINAKO","Wait, seriously?"),
      line("MINAKO AINO","Of course! Together, we'll dominate this tournament!",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","Do you actually know how to play baseball?"),
      line("MINAKO AINO","Of course! I've watched at least three baseball matches!",[{file:chars.minako.excited,side:"right"}]),
      line("-MINAKO","That's not the same as playing baseball."),
      line("MINAKO AINO","Details! Besides, how hard can it be?",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","I'm beginning to regret this partnership."),
      line("DHRUVIK","Greetings, fellow baseball enthusiasts.",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("BODORO","...",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","We are ordinary players who enjoy the sport of baseball.",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("-MINAKO","Why did you introduce yourselves like that?"),
      line("DHRUVIK","No reason.",[{file:chars.dhruvik.normal,side:"left"}]),
      line("NARRATOR","[Perry the Platypus watches them from behind a nearby Christmas tree.]"),
      line("NARRATOR","[He adjusts his fedora.]"),
      line("PERRY","*Chitter.*",[{file:chars.perry.normal,side:"right"}])
    );

    add(pause({setup:()=>{setScene("BG02.png",[{file:chars.minako.happy,side:"right"},{file:chars.wendoka.normal,side:"left"}],[],"THREE STRIKES OF BAD DECISIONS",2);}}));
    add(
      line("WENDOKA","Before we start, I need every team to check in and collect their equipment.",[{file:chars.wendoka.normal,side:"left"}]),
      line("MINAKO AINO","Let's go, partner! First, we need to make a good impression!",[{file:chars.minako.excited,side:"right"}]),
      line("FLAMETAIL","Hey! Since you're the star team, would you like to help promote my manga?",[{file:chars.flametail.normal,side:"left"}],[{file:propFiles.manga,side:"right",width:"18%"}]),
      line("MINAKO AINO","Absolutely! Anything for the fans!",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","I have a bad feeling about this.")
    );
    add(choice("How should -Minako respond?",[
      {id:"anthem",text:"Agree to read Flametail's manga aloud during the national anthem."},
      {id:"duel",text:"Challenge Flametail to a duel."},
      {id:"gear",text:"Ask Flametail to sponsor the team's baseball equipment instead."}
    ],"gear"));
    add(pause({setup:()=>{setScene("BG03.png",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}],[],"THE SUSPICIOUS DUO",3);}}));
    add(
      line("DHRUVIK","The operation begins once the final match starts.",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("BODORO","...",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","Remember, nobody must discover our true identities.",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("BODORO","...",[{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","Ah! Fellow athlete! Lovely weather we're having!",[{file:chars.dhruvik.normal,side:"left"}]),
      line("-MINAKO","It's snowing."),
      line("DHRUVIK","Indeed. Suspiciously festive.",[{file:chars.dhruvik.normal,side:"left"}]),
      line("PERRY","*Chitter!*",[{file:chars.perry.referee,side:"right"}]),
      line("NARRATOR","[He points towards the duo, then gestures towards a suspicious equipment bag.]"),
      line("MINAKO AINO","Is that platypus trying to tell us something?",[{file:chars.minako.surprised,side:"right"}]),
      line("-MINAKO","I think something is wrong.")
    );
    add(choice("What should -Minako do?",[
      {id:"mafia",text:"Ask Dhruvik and BODORO whether they're members of the mafia."},
      {id:"trivia",text:"Challenge them to a game of trivia."},
      {id:"bag",text:"Investigate the suspicious equipment bag."}
    ],"bag"));
    add(
      line("NARRATOR","[The bag contains wires, a remote control, and a strange red button.]",null,[{file:propFiles.bag,side:"left",width:"22%"},{file:propFiles.remote,side:"right",width:"16%"}]),
      line("-MINAKO","...That's definitely not baseball equipment."),
      line("PERRY","*CHITTER!*",[{file:chars.perry.referee,side:"right"}]),
      line("DHRUVIK","BODORO! OUR COVER IS BLOWN!",[{file:chars.dhruvik.panicked,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("BODORO","...",[{file:chars.dhruvik.panicked,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","Retreat! We shall finish this during the final match!",[{file:chars.dhruvik.panicked,side:"left"}]),
      line("NARRATOR","[The duo runs away.]"),
      line("MINAKO AINO","WAIT! DOES THIS MEAN WE GET TO FIGHT CRIMINALS?!",[{file:chars.minako.excited,side:"right"}]),
      line("-MINAKO","I thought we were playing baseball.")
    );

    add(pause({setup:()=>{setScene("BG04.png",[{file:chars.wendoka.normal,side:"left"}],[],"THE FINAL INNING",4);playMusic("bgm_sports.mp3");}}));
    add(
      line("WENDOKA","We're entering the final inning! And somehow, despite everything, the tournament is still running!",[{file:chars.wendoka.normal,side:"left"}]),
      line("FLAMETAIL","Don't forget to buy my manga! Available at the merchandise booth!",[{file:chars.flametail.normal,side:"right"}]),
      line("WENDOKA","PLEASE STOP!",[{file:chars.wendoka.annoyed,side:"left"}]),
      line("DHRUVIK","ENOUGH! Our plan has been discovered!",[{file:chars.dhruvik.angry,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("BODORO","...",[{file:chars.dhruvik.angry,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","We were going to sabotage the tournament, cause a distraction, and steal the championship trophy!",[{file:chars.dhruvik.angry,side:"left"}]),
      line("-MINAKO","Why?"),
      line("DHRUVIK","The trophy is worth a fortune!",[{file:chars.dhruvik.normal,side:"left"}]),
      line("WENDOKA","It's literally a plastic trophy.",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("DHRUVIK","...",[{file:chars.dhruvik.normal,side:"left"}]),
      line("BODORO","...",[{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","THE PRINCIPLE OF THE MATTER!",[{file:chars.dhruvik.angry,side:"left"}]),
      line("NARRATOR","[Dhruvik presses a button on a remote.]",null,[{file:propFiles.remote,side:"right",width:"16%"}]),
      line("NARRATOR","[A giant Christmas decoration begins blinking ominously.]",null,[{file:propFiles.decoration,side:"center",width:"25%"}]),
      line("MINAKO AINO","IS THAT A BOMB?!",[{file:chars.minako.surprised,side:"right"}]),
      line("PERRY","*CHITTER!*",[{file:chars.perry.agent,side:"left"}]),
      line("-MINAKO","WAIT. YOU'RE A SECRET AGENT?!"),
      line("NARRATOR","[Perry gives a thumbs-up.]",[{file:chars.perry.thumbs,side:"left"}]),
      line("DHRUVIK","It doesn't matter! Our plan cannot be stopped!",[{file:chars.dhruvik.angry,side:"right"}]),
      line("NARRATOR","[A countdown appears on the decoration. 30 seconds.]"),
      line("WENDOKA","MY STADIUM INSURANCE DOESN'T COVER THIS!",[{file:chars.wendoka.annoyed,side:"left"}]),
      line("FLAMETAIL","Does the explosion count as free publicity?",[{file:chars.flametail.confused,side:"right"}]),
      line("WENDOKA","NO!",[{file:chars.wendoka.annoyed,side:"left"}]),
      line("NARRATOR","[Perry rushes towards the device, but Dhruvik blocks him.]"),
      line("DHRUVIK","You shall not pass!",[{file:chars.dhruvik.angry,side:"left"}]),
      line("MINAKO AINO","Partner! This is our moment!",[{file:chars.minako.excited,side:"right"}]),
      line("-MINAKO","What are you thinking?"),
      line("MINAKO AINO","We're going to save Christmas... WITH BASEBALL!",[{file:chars.minako.excited,side:"right"}])
    );
    add(choice("How should the duo stop the threat?",[
      {id:"snowball",text:"Throw a snowball at Dhruvik and hope he forgets the plan."},
      {id:"jakkun",text:"Ask Flametail to stop the goon."},
      {id:"bat",text:"Use the baseball bat to launch the remote control towards Perry."}
    ],"bat"));
    add(
      line("MINAKO AINO","PERFECT! I'LL HIT IT!",[{file:chars.minako.excited,side:"right"}]),
      line("-MINAKO","Wait, don't miss!"),
      line("NARRATOR","[Minako Aino swings with all her might.]"),
      line("NARRATOR","[SFX: WHOOSH!]"),
      line("NARRATOR","[The remote flies across the stadium. Perry catches it midair and disables the device.]",[{file:chars.perry.agent,side:"left"}],[{file:propFiles.remote,side:"right",width:"13%"}]),
      line("NARRATOR","[The countdown stops at 00:01.]"),
      line("NARRATOR","[Everyone freezes.]"),
      line("PERRY","*Chitter.*",[{file:chars.perry.agent,side:"left"}]),
      line("NARRATOR","[A beat of silence. Then a nearby Christmas firework suddenly goes off.]"),
      line("NARRATOR","[SFX: KABOOM!]"),
      line("NARRATOR","[Everyone screams and ducks.]"),
      line("WENDOKA","...",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("WENDOKA","I'M NEVER HOSTING THIS AGAIN.",[{file:chars.wendoka.annoyed,side:"left"}]),
      line("NARRATOR","[Dhruvik and BODORO are apprehended by Perry.]"),
      line("DHRUVIK","This isn't over! We'll return!",[{file:chars.dhruvik.panicked,side:"left"},{file:chars.bodoro.neutral,side:"right"}]),
      line("BODORO","...",[{file:chars.bodoro.neutral,side:"right"}]),
      line("DHRUVIK","BODORO, STOP WAVING AT THEM!",[{file:chars.dhruvik.angry,side:"left"},{file:chars.bodoro.smile,side:"right"}]),
      line("NARRATOR","[The duo is dragged away.]")
    );

    add(pause({setup:()=>{setScene("BG02.png",[{file:chars.wendoka.exasperated,side:"left"},{file:chars.minako.happy,side:"right"}],[],"ONE LAST SWING",5);playMusic("bgm_christmas.mp3");}}));
    add(
      line("WENDOKA","I organized a baseball tournament. How did I end up organizing a criminal investigation?",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("FLAMETAIL","At least my manga got some exposure.",[{file:chars.flametail.normal,side:"right"}]),
      line("WENDOKA","Your manga was used as a shield.",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("FLAMETAIL","Exactly. A five-star review from me.",[{file:chars.flametail.excited,side:"right"}]),
      line("MINAKO AINO","Partner! We did it!",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","Yeah. I guess we make a pretty good team."),
      line("MINAKO AINO","Of course! We're unstoppable!",[{file:chars.minako.excited,side:"right"}]),
      line("MINAKO AINO","So... shall we claim our prize?",[{file:chars.minako.happy,side:"right"}],[{file:propFiles.trophy,side:"left",width:"13%"}]),
      line("WENDOKA","Technically, you didn't win the tournament.",[{file:chars.wendoka.normal,side:"left"}]),
      line("MINAKO AINO","WHAT?!",[{file:chars.minako.surprised,side:"right"}]),
      line("WENDOKA","The final match was interrupted by an attempted bombing. The result is a forfeit.",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("FLAMETAIL","I think that should count as a win.",[{file:chars.flametail.confused,side:"right"}]),
      line("WENDOKA","...",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("WENDOKA","Fine. You two can have the trophy. I just want everyone to go home safely.",[{file:chars.wendoka.exasperated,side:"left"}]),
      line("MINAKO AINO","YAAAAAY!",[{file:chars.minako.excited,side:"right"}]),
      line("NARRATOR","[Perry quietly places a small Christmas present beside -Minako.]",[{file:chars.perry.normal,side:"left"}]),
      line("-MINAKO","What's this?"),
      line("NARRATOR","[The gift contains a baseball signed by Perry.]",null,[{file:propFiles.baseball,side:"center",width:"22%"}]),
      line("-MINAKO","...Thanks, Perry."),
      line("PERRY","*Chitter.*",[{file:chars.perry.thumbs,side:"left"}]),
      line("NARRATOR","[Perry puts on his fedora and walks away into the snowy night.]",[{file:chars.perry.agent,side:"left"}]),
      line("MINAKO AINO","Hey, partner! You know what?",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","What?"),
      line("MINAKO AINO","I think this was the best Christmas tournament ever!",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","Even with the attempted bombing?"),
      line("MINAKO AINO","Especially with the attempted bombing!",[{file:chars.minako.excited,side:"right"}]),
      line("-MINAKO","..."),
      line("MINAKO AINO","Anyway, I'm glad I got paired with you.",[{file:chars.minako.affection,side:"right"}]),
      line("-MINAKO","Yeah. Me too."),
      line("MINAKO AINO","Partner! Let's play again next Christmas!",[{file:chars.minako.happy,side:"right"}]),
      line("-MINAKO","Can we have a normal Christmas next time?"),
      line("MINAKO AINO","...",[{file:chars.minako.happy,side:"right"}]),
      line("MINAKO AINO","No promises!",[{file:chars.minako.excited,side:"right"}])
    );

    add(pause({setup:()=>{setScene("BG05.png",[{file:chars.minako.happy,side:"right"}],[],"ONE LAST CHRISTMAS DECISION",5);}}));
    add(line("MINAKO AINO","Hey, partner! Before we go, what should we do?",[{file:chars.minako.happy,side:"right"}]));
    add(choice("How will -Minako celebrate Christmas?",[
      {id:"good",text:"Stay with Minako Aino and celebrate Christmas together."},
      {id:"bad",text:"Join Dhruvik and BODORO in their prison escape plan."}
    ],null));
    add(pause({kind:"ending"}));
    return q;
  }

  function showLine(item) {
    current = item;
    speakerEl.textContent = item.speaker === "NARRATOR" ? "" : (item.speaker || "");
    dialogueEl.textContent = item.text || "";
    choicesEl.classList.add("hidden"); choicesEl.innerHTML = "";
    nextBtn.classList.remove("hidden");
    if (item.cast) setScene(null,item.cast,item.props || []);
    else if (item.props) { propLayer.innerHTML=""; item.props.forEach(p=>{const img=document.createElement("img");img.className="prop "+(p.side||"center");img.src=p.file;if(p.width)img.style.width=p.width;propLayer.appendChild(img);}); }
    if (item.speaker === "NARRATOR" && item.text.includes("SFX: WHOOSH")) playSfx("sfx_whoosh.mp3");
    if (item.speaker === "NARRATOR" && item.text.includes("swings with all her might")) playSfx("sfx_baseball_hit.mp3");
    if (item.speaker === "NARRATOR" && item.text.includes("KABOOM")) playSfx("sfx_fireworks.mp3");
    if (item.speaker === "NARRATOR" && item.text.includes("Camera")) playSfx("sfx_camera_shutter.mp3");
    if (item.speaker === "PERRY") playSfx("sfx_perry_chitter.mp3");
  }

  function showChoice(item) {
    current = item; speakerEl.textContent = ""; dialogueEl.textContent = item.prompt;
    nextBtn.classList.add("hidden"); choicesEl.classList.remove("hidden"); choicesEl.innerHTML = "";
    item.options.forEach((opt, i) => {
      const button = document.createElement("button"); button.className = "choice-button";
      button.textContent = `${i+1}. ${opt.text}`;
      button.addEventListener("click", () => handleChoice(item,opt));
      choicesEl.appendChild(button);
    });
  }

  function handleChoice(item,opt) {
    if (item.correctId && opt.id !== item.correctId) {
      const reaction = {
        anthem:[say("-MINAKO","Read it during the national anthem? I don't think that's appropriate."),say("-MINAKO","Nah, not gonna do that.")],
        duel:[say("-MINAKO","It's time to d-d-d-duel!"),say("FLAMETAIL","...Is this about the manga?"),say("-MINAKO","Wait, why am I challenging the sponsor to a duel?"),say("-MINAKO","Nah, not gonna do that.")],
        mafia:[say("-MINAKO","So... are you two secretly members of the mafia?"),say("DHRUVIK","WHAT? No! We are ordinary baseball players!"),say("-MINAKO","That was suspiciously quick.")],
        trivia:[say("-MINAKO","Actually, how about a trivia quiz?"),say("DHRUVIK","A trivia quiz? Now?"),say("BODORO","..."),say("DHRUVIK","I refuse to be distracted by your games!"),say("-MINAKO","Fair enough. I probably would've lost anyway.")],
        snowball:[say("-MINAKO","A snowball? Against a criminal mastermind?")],
        jakkun:[say("-MINAKO","JAKKUN, STOP THE GOON!"),say("FLAMETAIL","...Who?"),say("-MINAKO","Wait. How is that going to help us?!")]
      }[opt.id] || [];
      const remaining = item.options.filter(o=>o.id!==opt.id);
      choicesEl.innerHTML = ""; choicesEl.classList.add("hidden"); nextBtn.classList.remove("hidden");
      const after = () => {
        if (remaining.length === 1) {
          item.options = remaining;
          showChoice(item);
        } else {
          item.options = remaining;
          showChoice(item);
        }
      };
      playReactionSequence(reaction,after);
    } else if (item.correctId) {
      choicesEl.classList.add("hidden"); nextBtn.classList.remove("hidden");
      if (opt.id==="gear") playReactionSequence([
        say("-MINAKO","How about sponsoring some actual baseball equipment?"),
        say("FLAMETAIL","Hmmm... Fine. But I'm putting my manga advertisements on the bats."),
        say("MINAKO AINO","As long as I get the biggest bat!"),
        say("-MINAKO","Please don't use it for anything other than baseball.")
      ], advance);
      if (opt.id==="bag") advance();
      if (opt.id==="bat") advance();
    } else {
      choicesEl.classList.add("hidden"); nextBtn.classList.remove("hidden");
      if (opt.id==="good") startEnding(true); else startEnding(false);
    }
  }

  function playReactionSequence(lines,done) {
    let i=0;
    const show=()=>{ if(i>=lines.length){done();return;} showLine(lines[i++]); current._reactionNext=show; };
    show();
  }

  function advance() {
    if (screenMode === "card") { showCredits(); return; }
    if (screenMode === "credits") { location.reload(); return; }
    if (current && current._reactionNext) { const fn=current._reactionNext; current._reactionNext=null; fn(); return; }
    index++;
    render();
  }
  function render() {
    if (index>=queue.length) return;
    const item=queue[index];
    if (item.type==="pause") {
      if (item.setup) item.setup();
      index++; render(); return;
    }
    if (item.type==="choice") { showChoice(item); return; }
    if (item.type==="card") { showCard(item); return; }
    showLine(item);
  }
  function startEnding(good) {
    choicesEl.classList.add("hidden"); nextBtn.classList.remove("hidden");
    const ending = good ? [
      say("-MINAKO","I think I'll stay with you. We deserve a little celebration after today."),
      say("MINAKO AINO","AWWW! YOU REALLY ARE THE BEST PARTNER!"),
      say("WENDOKA","Everyone! Christmas photo!"),
      say("FLAMETAIL","Hold on! Let me put my manga in the frame!"),
      say("WENDOKA","NO!"),
      say("NARRATOR","[Perry appears behind everyone and gives a thumbs-up.]"),
      say("NARRATOR","[SFX: Camera shutter.]",null,[{file:propFiles.group,side:"center",width:"46%"}]),
      say("MINAKO AINO","Merry Christmas, partner!"),
      say("-MINAKO","Merry Christmas!")
    ] : [
      say("-MINAKO","Actually, I think I'll join Dhruvik and BODORO."),
      say("DHRUVIK","Excellent! A new recruit!"),
      say("BODORO","..."),
      say("DHRUVIK","Welcome to the family. Our first mission is to escape this prison."),
      say("-MINAKO","What's the plan?"),
      say("DHRUVIK","A plan? Oh, we haven't gotten that far."),
      say("-MINAKO","...What?")
    ];
    const endingCast = good ? [{file:chars.minako.affection,side:"right"},{file:chars.wendoka.normal,side:"left"},{file:chars.flametail.normal,side:"center"}] : [{file:chars.dhruvik.normal,side:"left"},{file:chars.bodoro.neutral,side:"right"}];
    setScene(good?"BG05.png":"BG06.png",endingCast,[],good?"GOOD ENDING — A CHRISTMAS HOME RUN!":"BAD ENDING — MAFIA CHRISTMAS!");
    playMusic(good?"bgm_ending.mp3":"bgm_christmas.mp3");
    let i=0;
    const finish=()=>{
      if(i<ending.length){ showLine(ending[i++]); current._reactionNext=finish; }
      else {
        const card=good?A+"GoodEndingCard.png":A+"BadEndingCard.png";
        showCard({path:card,label:good?"GOOD ENDING — A CHRISTMAS HOME RUN!":"BAD ENDING — MAFIA CHRISTMAS!"});
      }
    };
    finish();
  }
  function showCard(item) {
    characterLayer.innerHTML=""; propLayer.innerHTML="";
    bg.src = item.path;
    speakerEl.textContent=""; dialogueEl.textContent=item.label || "";
    choicesEl.classList.add("hidden"); nextBtn.classList.remove("hidden");
    nextBtn.onclick = () => showCredits();
  }
  function showCredits() {
    nextBtn.onclick = advance;
    bg.src = A+"Credits.png";
    characterLayer.innerHTML="";
    speakerEl.textContent=""; dialogueEl.textContent="A Christmas Special for -Minako\n\nMerry Christmas, -Minako! Wishing you a holiday full of home runs, plot twists and exactly the right amount of explosions.";
    nextBtn.textContent="↻";
    nextBtn.onclick=()=>location.reload();
    $("chapter-label").textContent="CREDITS";
  }
  function startGame() {
    started=true; screenMode="story";
    titleScreen.classList.add("hidden"); storyScreen.classList.remove("hidden");
    queue=buildStory(); index=0; nextBtn.textContent="▼"; render();
  }
  $("start-button").addEventListener("click",startGame);
  nextBtn.addEventListener("click",advance);
  dialogueEl.addEventListener("click",advance);
  $("music-toggle").addEventListener("click",()=>{
    musicEnabled=!musicEnabled;
    $("music-toggle").textContent=musicEnabled?"♫":"♪̸";
    if(musicEnabled) music.play().catch(()=>{}); else music.pause();
  });
  $("restart-button").addEventListener("click",()=>location.reload());
  document.addEventListener("keydown",e=>{
    if(!started)return;
    if(e.key==="Enter" || e.key===" "){ if(!choicesEl.classList.contains("hidden"))return; e.preventDefault(); advance(); }
  });
})();