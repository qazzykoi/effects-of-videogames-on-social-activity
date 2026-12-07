const scenes = [
  {
    chapter: "CHAPTER 01 / THE QUIET",
    time: "MONDAY EVENING · ALEX'S ROOM",
    title: "A familiar glow.",
    text: [
      "Alex moved to this city four months ago for a job in marketing. It seemed like a fresh start. The old friend group chat still exists, but the messages have thinned out—they're busy with their own lives back home.",
      "The new apartment is small but mine. The desk faces a window that overlooks a parking lot. Some evenings, the silence feels peaceful. Other evenings, it feels heavy.",
      "Tonight is one of the heavy ones. Work was draining—another meeting where Alex's ideas were talked over. The gaming platform shows three friends online. A local 'young professionals' meetup invitation sits in the messages. The game update just finished downloading."
    ],
    evidence: [
      "<strong>Isolation can come first.</strong> Gao and colleagues followed 367 undergraduates over three waves. Earlier loneliness was associated with later online game addiction, partly through fear of missing out. The study involved Chinese students during the pandemic, so it may not generalize to everyone. [3]",
      "<strong>Not all play is the same.</strong> A Korean study of 5,511 adults found lower loneliness among low-risk gamers than other gaming groups. Its cross-sectional design cannot establish what caused the difference. [6]"
    ],
    choices: [
      { label: "Log on and play—at least there, skill matters", result: "Alex launches the game. Within twenty minutes, the pressure has lifted. It's a small escape.", kind: "withdraw", next: 7, alexType: "isolated" },
      { label: "Push through the anxiety and RSVP to the meetup", result: "Alex's stomach tightens. But the message is sent: 'I'll be there.' It's done. Can't take it back now.", kind: "reach", next: 1, alexType: "connected" }
    ]
  },
  {
    chapter: "CHAPTER 02A / COFFEE & CONVERSATION",
    time: "WEDNESDAY AFTER WORK · A COFFEE SHOP DOWNTOWN",
    title: "Everyone seems to know each other.",
    text: [
      "The meetup was supposed to feel welcoming. The organizer—a woman named Jordan—introduced everyone by their job titles and hobbies. Alex listened more than talked, nursing a cold coffee.",
      "By the end, Jordan invited a few people to a gaming session at her place next weekend. 'We're starting a campaign,' she said. 'Nothing serious, just for fun.' Alex nodded, but the moment felt slippery—too friendly, too fast."
    ],
    evidence: [
      "<strong>Social anxiety can complicate things.</strong> Byeon's review notes that gaming addiction is associated with social anxiety in multiple studies. But the direction is unclear—does social anxiety push people toward gaming, or does gaming reduce real-world practice that could ease anxiety? [1]",
      "<strong>Games can be a bridge.</strong> Granic and colleagues reviewed research suggesting that cooperative games can encourage social and prosocial skills, potentially helping people practice social interaction in a lower-pressure environment. [4]"
    ],
    choices: [
      { label: "Accept Jordan's invite and try something new offline", result: "Alex decides to take the step. The campaign starts Saturday evening. It's awkward at first, but by the end, everyone is laughing together.", kind: "reach", next: 2, alexType: "connected" },
      { label: "Politely decline and go back to solo play", result: "Alex thanks Jordan but says no. It feels safer. That evening, the solo game is waiting.", kind: "withdraw", next: 8, alexType: "isolated" }
    ]
  },
  {
    chapter: "CHAPTER 03A / IN THE ROOM",
    time: "SATURDAY EVENING · JORDAN'S APARTMENT",
    title: "Three strangers become a team.",
    text: [
      "Jordan's apartment smells like pizza and coffee. Two other people are already there—Casey and Morgan. They're setting up the game, joking about their characters.",
      "Alex sits down at the table. The first hour is awkward. But when the first enemy appears, something shifts. Everyone is working together, laughing at mistakes."
    ],
    evidence: [
      "<strong>Cooperative play builds bonds.</strong> Granic and colleagues found that cooperative gameplay encourages collaboration and prosocial behavior. The shared goal reduces social anxiety. [4]",
      "<strong>Face-to-face gaming helps most.</strong> Jung and Yu's review noted that in-person social gaming had stronger protective effects against loneliness than online-only play. [5]"
    ],
    choices: [
      { label: "Make plans to play again next week", result: "As everyone leaves, Jordan says, 'Same time next Saturday?' Alex nods. For the first time in weeks, there's something to look forward to.", kind: "reach", next: 3, alexType: "connected" },
      { label: "Decline to come back and resume solo gaming", result: "It was nice, but draining. Alex decides one session was enough. The familiar solo games feel safer anyway.", kind: "withdraw", next: 8, alexType: "isolated" }
    ]
  },
  {
    chapter: "CHAPTER 04A / THE PATTERN FORMS",
    time: "THREE WEEKS LATER · VARIOUS LOCATIONS",
    title: "New normal.",
    text: [
      "Three more sessions have happened. Each one is easier than the last. This past weekend, the group grabbed dinner before the game. No gaming—just talking.",
      "Alex's work stress still exists. But now when the pressure builds, there's a text from Jordan or Casey in the group chat. It doesn't erase the loneliness, but it softens it."
    ],
    evidence: [
      "<strong>Moderate gaming is protective when social.</strong> The Korean study found low-risk gamers, especially those in social contexts, reported lower loneliness than isolated gamers. [6]",
      "<strong>Social connection is the core benefit.</strong> While games provide the setting, it's the people that matter. The game is just the excuse to be together. [4]"
    ],
    choices: [
      { label: "Keep building these friendships; games stay a hobby", result: "Alex realizes the loneliness didn't come from the games—the games were a symptom. With people around, they're just fun again.", kind: "reach", next: 4, alexType: "connected" },
      { label: "Feel overwhelmed by the new social demands and retreat", result: "It's becoming complicated. The group expects regular attendance. Alex feels the pressure and starts making excuses to stay home.", kind: "withdraw", next: 11, alexType: "struggling" }
    ]
  },
  {
    chapter: "CHAPTER 05A / FOUR MONTHS IN",
    time: "SUNDAY MORNING · A COFFEE SHOP WITH JORDAN",
    title: "A different kind of normal.",
    text: [
      "Alex and Jordan meet for coffee regularly now, with or without the gaming group. Today they're discussing the upcoming campaign and something completely unrelated to games.",
      "Alex still plays games—some solo, some with the group, some with the old friends online. But it's balanced now. The city feels less like a foreign place."
    ],
    evidence: [
      "<strong>Loneliness is addressable.</strong> When people build genuine social connections, loneliness decreases regardless of gaming status. The research shows social connection is key. [4] [5]",
      "<strong>Recovery is sustainable.</strong> People who build new social relationships and activities often maintain healthier relationships with gaming and technology long-term. [1]"
    ],
    choices: [
      { label: "This is my success story", result: "Alex thinks back to those early lonely nights. Games were there, sure. But so is this—real connection. That's the difference.", kind: "reach", next: 15, alexType: "connected" }
    ]
  },
  {
    chapter: "CHAPTER 02B / ANOTHER NIGHT ALONE",
    time: "WEDNESDAY EVENING · ALEX'S APARTMENT",
    title: "The easier path.",
    text: [
      "Alex didn't go to the meetup. The message said 'sorry, something came up' but nothing actually came up.",
      "Instead, the game is loading. The friends list shows the usual people online. It's comfortable. It's safe. The day's stress starts to dissolve within minutes."
    ],
    evidence: [
      "<strong>Avoidance can become a pattern.</strong> Byeon's review links gaming with avoidance of real-world interaction and increased social anxiety. [1]",
      "<strong>Loneliness predicts heavier use.</strong> Gao found that existing loneliness often leads to more intensive gaming use, creating a feedback loop. [3]"
    ],
    choices: [
      { label: "Keep playing solo; it's just easier this way", result: "Hours pass. The day fades. When the game finally closes, it's past midnight and Alex is still alone.", kind: "withdraw", next: 10, alexType: "isolated" },
      { label: "Feel the loneliness and push yourself to reach out", result: "Alex pauses. This isn't what was wanted. A call to an old friend. It's awkward, but it's something.", kind: "reach", next: 12, alexType: "struggling" }
    ]
  },
  {
    chapter: "CHAPTER 03B / BACK TO THE FAMILIAR",
    time: "SATURDAY EVENING · ALEX'S APARTMENT",
    title: "The easier choice.",
    text: [
      "Alex declined Jordan's invite politely. Too awkward, too much. The solo game is loading.",
      "That evening, Alex plays for hours. No one to disappoint. No one to judge. The game doesn't ask for anything except time. And time is easy to give."
    ],
    evidence: [
      "<strong>Avoidance deepens isolation.</strong> When people consistently choose games over social opportunities, the anxiety about real-world interaction actually increases over time. [1]",
      "<strong>Loneliness reinforces the cycle.</strong> Fam and Männikkö's meta-analysis found that avoiding social situations can deepen both loneliness and media use. [2]"
    ],
    choices: [
      { label: "Tell yourself you'll try again another time", result: "Maybe next time. Maybe when you're feeling less anxious. But the weeks pass and there is no next time.", kind: "withdraw", next: 9, alexType: "isolated" },
      { label: "Feel the regret and reach back out", result: "By Sunday, the regret is sharp. Alex sends Jordan a message: 'I'm sorry. Can I come next week?' It's not too late.", kind: "reach", next: 2, alexType: "struggling" }
    ]
  },
  {
    chapter: "CHAPTER 03C / WEEKS PASS",
    time: "THREE WEEKS LATER · ALEX'S APARTMENT",
    title: "The pattern.",
    text: [
      "It's become routine. Work, home, game, bed, repeat. The meetup group sent a few invites, but it's been weeks now. The messages have stopped.",
      "The old friend group still plays every Friday. Alex joins them sometimes. But it feels different—like watching people through a glass wall."
    ],
    evidence: [
      "<strong>Gaming addiction can deepen isolation.</strong> Byeon's review of 14 studies found that heavy gaming is associated with decreased face-to-face interaction and increased social anxiety. [1]",
      "<strong>The feedback loop intensifies.</strong> As social skills atrophy from disuse and anxiety builds, games become an even more attractive escape. [2]"
    ],
    choices: [
      { label: "Accept this as normal; games are your thing now", result: "Alex makes peace with it. This is just who you are. The game is reliable. People aren't.", kind: "withdraw", next: 13, alexType: "isolated" },
      { label: "Realize something is wrong and ask for help", result: "One day, Alex's sibling calls. Within minutes, the whole story comes out—the isolation, the games, the feeling of being trapped. It's time to change.", kind: "reach", next: 14, alexType: "struggling" }
    ]
  },
  {
    chapter: "CHAPTER 03D / A DIFFERENT CHOICE",
    time: "THURSDAY NIGHT · ALEX'S APARTMENT",
    title: "Breaking the pattern.",
    text: [
      "Alex is halfway through a gaming session when it hits: this isn't what was wanted. The apartment is quiet. The game is bright.",
      "Alex closes the game and calls an old friend. The conversation is awkward at first, but it's real. By the end, plans are made: coffee this weekend."
    ],
    evidence: [
      "<strong>Reaching out reduces loneliness.</strong> While this is intuitive, the research confirms it: active attempts to connect, even when difficult, reduce loneliness significantly. [4]",
      "<strong>Breaking the cycle requires action.</strong> People who actively seek connection, even in small ways, often interrupt the gaming-isolation feedback loop. [2]"
    ],
    choices: [
      { label: "Follow through and prioritize the coffee meeting", result: "Saturday morning comes. Alex gets coffee with the friend. It's the first real social interaction in weeks. It doesn't fix everything, but it cracks the cycle open.", kind: "reach", next: 2, alexType: "struggling" },
      { label: "Flake out and go back to gaming instead", result: "By Saturday, the anxiety returns. Alex makes an excuse. The game is waiting. The cycle continues.", kind: "withdraw", next: 9, alexType: "isolated" }
    ]
  },
  {
    chapter: "CHAPTER 04B / THE SPIRAL",
    time: "TWO MONTHS LATER · ALEX'S APARTMENT",
    title: "Alone in the digital world.",
    text: [
      "Four months since moving to the city. It feels like four years. Work is mechanical. Home is the game. Meals are eaten while playing.",
      "The old friend group still sends invites to their online sessions. Alex joins sometimes, but mostly plays solo. The thought of actually going somewhere, being around people, feels impossible now."
    ],
    evidence: [
      "<strong>Addiction can develop from isolation.</strong> Gao's longitudinal study showed that existing loneliness predicted problematic gaming use over time, not just the reverse. [3]",
      "<strong>Social anxiety increases with isolation.</strong> People who avoid face-to-face interaction for months often develop anxiety that makes returning to social situations even harder. [1]"
    ],
    choices: [
      { label: "Hit rock bottom and admit something has to change", result: "One evening, the weight of it breaks through. Alex texts the sibling: 'I think I need help.' That message is the first step back.", kind: "reach", next: 14, alexType: "struggling" },
      { label: "Keep retreating deeper into games", result: "The game updates, new seasons start, the story continues. So does the isolation. Days blur together.", kind: "withdraw", next: 16, alexType: "isolated" }
    ]
  },
  {
    chapter: "CHAPTER 04C / REALITY CHECK",
    time: "SATURDAY MORNING · A PHONE CALL",
    title: "The intervention.",
    text: [
      "Alex's older sibling calls. Within minutes, the sibling asks: 'You okay? You've been quiet.'",
      "Alex doesn't want to talk about it, but it all comes out anyway. The moving, the loneliness, the games, the hours lost.",
      "The sibling listens. 'I know that feeling,' they say. 'It's not about the game. It's about what you're using it for.' They pause. 'You're not broken. But you do need to change things.'"
    ],
    evidence: [
      "<strong>Social support matters for recovery.</strong> People who have someone they can talk to about loneliness often make better decisions about their gaming habits. [4]",
      "<strong>Naming the problem helps.</strong> Recognizing that loneliness (not gaming itself) is the problem often leads to better outcomes than simply trying to cut back on gaming. [1] [3]"
    ],
    choices: [
      { label: "Take the advice and commit to making changes", result: "For the first time in months, Alex feels like things could be different. The conversation doesn't fix everything, but it's the moment change becomes possible.", kind: "reach", next: 2, alexType: "recovering" },
      { label: "Brush it off and hang up", result: "Alex deflects, laughs it away. The call ends. Alone again, the game boots up. It's easier than dealing with what was said.", kind: "withdraw", next: 11, alexType: "isolated" }
    ]
  },
  {
    chapter: "CHAPTER 05B / IGNORING THE WARNING",
    time: "TWO WEEKS LATER · ALEX'S APARTMENT",
    title: "No change.",
    text: [
      "The sibling's words echo sometimes, but it's easier to ignore them than act on them.",
      "Alex still plays. Still alone. The city still feels like a prison. Sometimes there's a text from Jordan, but those messages go unread."
    ],
    evidence: [
      "<strong>Denial extends the cycle.</strong> People who recognize they have a problem but don't act on it often experience worsening loneliness and gaming use over time. [2]",
      "<strong>Waiting for motivation to strike is ineffective.</strong> Recovery research shows that waiting to 'feel ready' often means never being ready. Action creates readiness, not the reverse. [1]"
    ],
    choices: [
      { label: "Eventually reach out when the pain becomes unbearable", result: "It takes another month, but finally the weight of it breaks through. Alex texts Jordan: 'I need help.' Recovery begins, late but not too late.", kind: "reach", next: 2, alexType: "recovering" },
      { label: "Keep waiting, keep playing, keep isolating", result: "Nothing changes. The game continues. The isolation continues.", kind: "withdraw", next: 16, alexType: "isolated" }
    ]
  },
  {
    chapter: "CHAPTER 06 / LOOKING BACK",
    time: "SIX MONTHS LATER · ALEX'S PERSPECTIVE",
    title: "What changed.",
    text: [
      "Alex still thinks about those early lonely nights. The games were real. The escape was real. The loneliness was real.",
      "But so is this: friends who text, coffee dates, the feeling of being part of something. The games didn't disappear. They just mattered less when other things mattered more."
    ],
    evidence: [
      "<strong>The relationship is complex.</strong> Games don't cause loneliness, and loneliness doesn't always lead to problematic gaming. But together—isolation + escape—they can deepen each other. [2] [3]",
      "<strong>What matters is connection.</strong> Whether through games, sports, art, or simple friendship, genuine human connection is what reduces loneliness. Games can be part of that, but they can't be all of it. [4] [5]"
    ],
    choices: [
      { label: "This is my story", result: "And it matters. It's not about games being good or bad. It's about loneliness being real and connection being the answer.", kind: "reach", next: 15, alexType: "recovering" }
    ]
  },
  {
    chapter: "CHAPTER 07 / THE DEAD END",
    time: "EIGHT MONTHS LATER · ALEX'S APARTMENT",
    title: "The story that didn't change.",
    text: [
      "The months pass. The game updates, new seasons start, the story continues. So does the isolation.",
      "Alex thought things would get better eventually. They didn't. The loneliness didn't turn into motivation for change. It turned into more games, more avoidance, more isolation."
    ],
    evidence: [
      "<strong>Without action, things worsen.</strong> Longitudinal studies show that isolation + heavy gaming use patterns tend to intensify over time without intervention. [1] [2]",
      "<strong>Waiting for things to get better doesn't work.</strong> Change requires action. The game doesn't require any of that. So people stay there."
    ],
    choices: [
      { label: "This is a story too", result: "It's what happens when loneliness goes unanswered and escape becomes everything. It's a warning.", kind: "withdraw", next: 15, alexType: "isolated" }
    ]
  },
  {
    chapter: "THE STORY ENDS",
    time: "NOW",
    title: "What did you learn?",
    text: [
      "Alex's story is one of many. Some people find connection early. Some retreat deeper. Some hit bottom and climb back up. Some never climb back.",
      "The research says games aren't inherently the problem. Loneliness is. And the way we respond to loneliness—with escape or with reaching out—that matters most."
    ],
    evidence: [
      "<strong>The truth is complex.</strong> Video games don't cause loneliness. But loneliness, combined with the ability to escape into gaming, can create a feedback loop where both deepen. [1] [2] [3]",
      "<strong>Connection is the answer.</strong> Whether through games, friends, family, or community—genuine human connection is what reduces loneliness and allows for healthier relationships with technology. [4] [5]"
    ],
    choices: [
      { label: "I understand", result: "You've reached the end of Alex's story. Now share what you think.", kind: "reach", next: 18 }
    ]
  }
];

const intro = document.querySelector("#intro");
const story = document.querySelector("#story");
const reflection = document.querySelector("#reflection");
const game = document.querySelector("#game");
let currentScene = 0;
let history = [];
let alexType = null;

function updateTheme(newAlexType) {
  document.documentElement.setAttribute("data-theme", newAlexType);
  const colors = {
    connected: "#7dd07a",
    isolated: "#c97c7c",
    recovering: "#d4a86c",
    struggling: "#8b7dd4"
  };
  document.documentElement.style.setProperty("--accent-color", colors[newAlexType] || colors.struggling);
}

function resetAnimations() {
  const storyMain = document.querySelector(".story-main");
  if (storyMain) {
    storyMain.style.animation = "none";
    setTimeout(() => {
      storyMain.style.animation = "";
    }, 10);
  }
}

function showScene() {
  resetAnimations();
  const scene = scenes[currentScene];
  document.querySelector("#chapter-label").textContent = scene.chapter;
  document.querySelector("#chapter-count").textContent = `${String(currentScene + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
  document.querySelector("#progress").style.width = `${((currentScene + 1) / 7) * 100}%`;
  document.querySelector("#scene-time").textContent = scene.time;
  document.querySelector("#scene-title").textContent = scene.title;
  const text = document.querySelector("#scene-text");
  text.replaceChildren();
  if (history.length) {
    const consequence = document.createElement("p");
    consequence.className = "consequence";
    consequence.textContent = history[history.length - 1].result;
    text.append(consequence);
  }
  scene.text.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    text.append(p);
  });
  document.querySelector("#evidence-text").innerHTML = scene.evidence.map((item) => `<p>${item}</p>`).join("");
  const choices = document.querySelector("#choices");
  choices.replaceChildren();
  scene.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    const number = document.createElement("span");
    number.className = "choice-number";
    number.textContent = `0${index + 1}`;
    const label = document.createElement("span");
    label.textContent = choice.label;
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    button.append(number, label, arrow);
    button.addEventListener("click", () => {
      history.push(choice);
      if (choice.alexType) {
        alexType = choice.alexType;
        updateTheme(alexType);
      }
      currentScene = choice.next !== undefined ? choice.next : currentScene + 1;
      if (currentScene < scenes.length) {
        showScene();
      } else {
        showReflection();
      }
      game.focus();
    });
    choices.append(button);
  });
}

function getAlexDescription(type) {
  const descriptions = {
    connected: {
      title: "CONNECTED ALEX",
      emoji: "🌱",
      description: "You created an Alex who chose courage over comfort. When faced with loneliness, Alex reached out. This Alex found that the antidote to isolation wasn't escape—it was connection. Games became a tool for togetherness, not a refuge from people.",
      color: "#7dd07a"
    },
    isolated: {
      title: "ISOLATED ALEX",
      emoji: "🌙",
      description: "You created an Alex who chose the familiar over the frightening. When loneliness struck, Alex retreated deeper into games. Without intervention or change, this Alex's isolation deepened, and the cycle continued. It's a cautionary tale—this could be anyone, including yourself.",
      color: "#c97c7c"
    },
    recovering: {
      title: "RECOVERING ALEX",
      emoji: "🌅",
      description: "You created an Alex who fell but eventually got back up. This Alex's path was harder—deeper into isolation before realizing something had to change. But recovery was possible. With support and action, Alex learned that reaching out is the first step back to connection.",
      color: "#d4a86c"
    },
    struggling: {
      title: "STRUGGLING ALEX",
      emoji: "⚡",
      description: "You created an Alex caught between two worlds. This Alex felt the pull of both connection and retreat, trying to balance social demands with the comfort of games. It's messy, complicated, and real—this Alex is still figuring it out.",
      color: "#8b7dd4"
    }
  };
  return descriptions[type] || descriptions.struggling;
}

function showReflection() {
  story.hidden = true;
  reflection.hidden = false;
  
  // Determine final Alex type
  let finalAlexType = "struggling";
  const reach = history.filter(c => c.kind === "reach").length;
  const withdraw = history.filter(c => c.kind === "withdraw").length;
  
  if (reach > withdraw + 1) finalAlexType = "connected";
  else if (withdraw > reach + 1) finalAlexType = "isolated";
  else if (reach > withdraw) finalAlexType = "recovering";
  
  const alexInfo = getAlexDescription(finalAlexType);
  
  const connections = history.filter((choice) => choice.kind === "reach").length;
  const summary = connections === 0
    ? "Alex consistently retreated. Each choice pulled deeper into games, away from people. The cycle became complete—isolation feeding more isolation."
    : connections === 1 || connections === 2
      ? "Alex's journey was complicated—some breakthroughs, some setbacks. It's the messy reality of change, where loneliness and hope both push and pull."
      : "Alex chose connection again and again. It wasn't always easy. But the games transformed from an escape into just one part of a fuller life.";
  
  document.querySelector("#ending-text").textContent = `${history[history.length - 1].result} ${summary}`;
  
  // Add Alex type reveal
  const alexReveal = document.createElement("div");
  alexReveal.className = "alex-reveal";
  alexReveal.style.borderTopColor = alexInfo.color;
  alexReveal.innerHTML = `
    <p class="alex-emoji">${alexInfo.emoji}</p>
    <h3 class="alex-type">${alexInfo.title}</h3>
    <p class="alex-description">${alexInfo.description}</p>
  `;
  
  const reflectionContent = document.querySelector("#reflection > h1").parentElement;
  reflectionContent.insertBefore(alexReveal, reflectionContent.querySelector("#ending-text"));
}

document.querySelector("#start").addEventListener("click", () => {
  intro.hidden = true;
  story.hidden = false;
  updateTheme("connected"); // Start neutral, will update with first choice
  showScene();
  game.focus();
});

document.querySelector("#opinion-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = document.querySelector('input[name="opinion"]:checked');
  if (!selected) return;
  document.querySelector("#response-opinion").textContent = selected.value;
  const reason = document.querySelector("#reason").value.trim();
  document.querySelector("#response-reason").textContent = reason;
  document.querySelector("#response-reason").hidden = !reason;
  document.querySelector("#opinion-form").hidden = true;
  document.querySelector("#response").hidden = false;
  document.querySelector("#response").scrollIntoView({ block: "nearest" });
});

document.querySelector("#restart").addEventListener("click", () => {
  currentScene = 0;
  history = [];
  alexType = null;
  document.documentElement.setAttribute("data-theme", "connected");
  document.documentElement.style.setProperty("--accent-color", "#7dd07a");
  
  // Remove any previous alex reveal
  const previousReveal = document.querySelector(".alex-reveal");
  if (previousReveal) previousReveal.remove();
  
  document.querySelector("#opinion-form").reset();
  document.querySelector("#opinion-form").hidden = false;
  document.querySelector("#response").hidden = true;
  reflection.hidden = true;
  intro.hidden = false;
  game.focus();
});
