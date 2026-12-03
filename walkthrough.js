const stages = [
  {
    image: 'simulation', view: 'ITO SIMULATION', component: 'ITO · SITE PLANNING',
    title: 'Rehearse before you deploy.',
    copy: 'Model the site, compare coverage and run practice scenarios before deployment.',
    note: 'Look for the HAAR operator view alongside simulated camera imagery.',
    caption: 'Cropped interface view from the ITO simulation.',
    alt: 'HAAR’s simulated airspace map above a simulated camera feed'
  },
  {
    image: 'airspace', view: 'HAAR LIVE MAP', component: 'HAAR · SENSOR FUSION',
    title: 'See one airspace picture.',
    copy: 'HAAR brings observations from compatible sensors together and correlates them into a shared track.',
    note: 'Look for the target list beside the map and the device status strip along the bottom.',
    caption: 'HAAR airspace map and target list from the technical presentation.',
    alt: 'HAAR live map with a selected target, connected sensors and device status'
  },
  {
    image: 'confirmation', view: 'LIVE CAMERA HANDOFF', component: 'RIEMANN · VISUAL VERIFICATION',
    title: 'Put eyes on the alert.',
    copy: 'A compatible camera can be directed to a sighting. RIEMANN tracks the object in the video feed so the operator can assess the alert with visual evidence.',
    note: 'Look for the live camera panel beside the HAAR map.',
    caption: 'Frame from the live camera handoff demo, brightened for legibility.',
    alt: 'HAAR airspace map with a live camera panel on the right'
  },
  {
    image: 'response', view: 'FIELD OPERATOR STATION', component: 'LAPLACE DOME · OPERATOR DECISION',
    title: 'Coordinate the right response.',
    copy: 'The operator assesses the verified alert and follows the site’s escalation procedures. Where the deployment and applicable rules permit, an authorised operator can approve interception.',
    note: 'The field demonstration shows how operators can consult the map and camera feeds together before deciding how to respond.',
    caption: 'Field photograph of the operator station with HAAR and live camera monitors.',
    alt: 'Operator seated in front of the HAAR map and live camera feeds at a field demonstration'
  },
  {
    image: 'record', view: 'HAAR INCIDENTS', component: 'HAAR · INCIDENT RECORD',
    title: 'Keep the evidence together.',
    copy: 'HAAR records the timeline, tracks and available video for review. The incident list brings records together for the operator.',
    note: 'Look for the search and date filters above the recorded incidents.',
    caption: 'The HAAR Incidents screen from the technical presentation.',
    alt: 'HAAR Incidents screen with search, date filters and recorded events'
  },
  {
    image: 'replay', view: 'HAAR RECORDED INCIDENT ACTIONS', component: 'HAAR · REPLAY & REPORTING',
    title: 'Review what happened.',
    copy: 'Open a recorded incident to revisit how the event unfolded and use the supporting evidence in your report.',
    note: 'Look for the play control in the Actions column. This detail shows the entry point for replay.',
    caption: 'Detail of the replay controls in the HAAR incident list.',
    alt: 'Detail of the HAAR Incidents table with a play control beside each recorded incident'
  }
];

const buttons = [...document.querySelectorAll('.steps button')];
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
const frame = document.querySelector('#operator-frame');
const frameLink = document.querySelector('#frame-link');
const fields = {
  view: document.querySelector('#view-label'),
  component: document.querySelector('#product'),
  title: document.querySelector('#stage-title'),
  copy: document.querySelector('#stage-copy'),
  note: document.querySelector('#stage-note'),
  caption: document.querySelector('#frame-caption')
};
let current = 0;

function select(index) {
  current = index;
  const stage = stages[index];
  buttons.forEach((button, position) => button.setAttribute('aria-pressed', position === index));
  for (const [key, element] of Object.entries(fields)) element.textContent = stage[key];
  frame.alt = stage.alt;
  frame.src = './' + stage.image + '.webp';
  frameLink.href = frame.src;
  previous.disabled = index === 0;
  next.disabled = index === stages.length - 1;
}

buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
previous.addEventListener('click', () => select(current - 1));
next.addEventListener('click', () => select(current + 1));
select(0);
