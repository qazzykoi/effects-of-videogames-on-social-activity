const scenes = [
  {
    chapter: "CHAPTER 01 / THE QUIET",
    time: "MONDAY EVENING · ALEX’S ROOM",
    title: "A familiar glow.",
    text: [
      "Alex moved to a new city a few months ago. The group chats are quieter now, and making new friends feels harder than expected.",
      "Tonight, the apartment is silent. A game update is downloading, and an invitation to a local meetup sits unanswered on the phone."
    ],
    evidence: [
      "<strong>Isolation can come first.</strong> Gao and colleagues followed 367 undergraduates over three waves. Earlier loneliness was associated with later online game addiction, partly through fear of missing out. The study involved Chinese students during the pandemic, so it may not generalize to everyone. [3]",
      "<strong>Not all play is the same.</strong> A Korean study of 5,511 adults found lower loneliness among low-risk gamers than other gaming groups. Its cross-sectional design cannot establish what caused the difference. [6]"
    ],
    choices: [
      { label: "Log on for a familiar escape", result: "Alex spends the evening in a familiar world. It helps for a while, but the meetup message remains unanswered.", kind: "withdraw" },
      { label: "Reply to the meetup invitation", result: "Alex replies yes. It’s a small step, and the thought of going still feels intimidating.", kind: "reach" }
    ]
  },
  {
    chapter: "CHAPTER 02 / THE INVITE",
    time: "WEDNESDAY NIGHT · ONLINE",
    title: "A place at the table.",
    text: [
      "An old friend, Sam, invites Alex to join a cooperative game. Their teammate is Sam’s grandmother, who has recently started playing too.",
      "They need one more person. Alex can join them, or keep playing alone."
    ],
    evidence: [
      "<strong>Games can connect.</strong> Granic and colleagues reviewed research suggesting that cooperative games can encourage social and prosocial skills. Their review emphasizes benefits, so it is one part of a larger picture. [4]",
      "<strong>Connection matters.</strong> Jung and Yu’s review of nine studies found the strongest reductions in loneliness with social, multiplayer formats for older adults. Most studies came from East Asia. [5]"
    ],
    choices: [
      { label: "Join Sam’s team", result: "The three laugh their way through a messy first round. Alex and Sam make plans to catch up again.", kind: "reach" },
      { label: "Keep playing solo", result: "The solo game is comforting, but Alex misses the chance to catch up with Sam tonight.", kind: "withdraw" }
    ]
  },
  {
    chapter: "CHAPTER 03 / ONE MORE ROUND",
    time: "FRIDAY NIGHT · 11:48 PM",
    title: "The hours slip by.",
    text: [
      "Alex has been playing for hours. Sam sends a message: “Want to grab coffee tomorrow?” Another round is about to start, and Alex is tempted to stay up.",
      "Playing isn’t inherently a problem—but lately Alex has been using it to avoid uncomfortable feelings."
    ],
    evidence: [
      "<strong>Withdrawal can deepen.</strong> Byeon’s review of 14 studies links gaming addiction with less face-to-face interaction and greater social anxiety. Its focus on addiction limits what it can tell us about casual play. [1]",
      "<strong>A possible feedback loop.</strong> Fam and Männikkö’s meta-analysis of 26 longitudinal studies found associations in both directions between loneliness and problematic media use, which includes more than gaming. The effects varied and do not prove causation. [2]"
    ],
    choices: [
      { label: "Set a stopping point and reply to Sam", result: "Alex finishes the round, replies to Sam, and gets some rest. Coffee is on for tomorrow.", kind: "reach" },
      { label: "Keep playing and answer later", result: "One more round becomes several. Alex wakes late and sees Sam’s message still waiting.", kind: "withdraw" }
    ]
  }
];

const intro = document.querySelector("#intro");
const story = document.querySelector("#story");
const reflection = document.querySelector("#reflection");
const game = document.querySelector("#game");
let currentScene = 0;
let history = [];

function showScene() {
  const scene = scenes[currentScene];
  document.querySelector("#chapter-label").textContent = scene.chapter;
  document.querySelector("#chapter-count").textContent = `${String(currentScene + 1).padStart(2, "0")} / 03`;
  document.querySelector("#progress").style.width = `${((currentScene + 1) / scenes.length) * 100}%`;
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
      currentScene += 1;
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

function showReflection() {
  story.hidden = true;
  reflection.hidden = false;
  const connections = history.filter((choice) => choice.kind === "reach").length;
  const summary = connections === 0
    ? "This week, Alex often chose the comfort of playing alone, leaving invitations unanswered. The game offered relief, but the distance from others remained."
    : connections === scenes.length
      ? "This week, Alex made room for others both online and offline. The game was one place to connect, not the whole story."
      : "This week, Alex found moments of connection and moments of retreat. The same game could offer comfort, companionship, or a way to avoid reaching out.";
  document.querySelector("#ending-text").textContent = `${history[history.length - 1].result} ${summary}`;
}

document.querySelector("#start").addEventListener("click", () => {
  intro.hidden = true;
  story.hidden = false;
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
  document.querySelector("#opinion-form").reset();
  document.querySelector("#opinion-form").hidden = false;
  document.querySelector("#response").hidden = true;
  reflection.hidden = true;
  intro.hidden = false;
  game.focus();
});
