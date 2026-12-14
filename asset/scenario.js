const cohort = document.querySelector('#scenario-cohort');
const size = document.querySelector('#scenario-size');
const churners = document.querySelector('#scenario-churners');
const targeted = document.querySelector('#scenario-targeted');
const random = document.querySelector('#scenario-random');
const control = document.querySelector('#scenario-control');
const format = new Intl.NumberFormat('en');

function updateScenario() {
  const episodes = cohort.valueAsNumber;
  const expectedChurners = episodes * 0.1;
  size.value = format.format(episodes);
  cohort.setAttribute('aria-valuetext', `${size.value} expiry episodes`);
  churners.textContent = format.format(expectedChurners);
  targeted.textContent = format.format(expectedChurners * 0.6);
  random.textContent = format.format(expectedChurners * 0.1);
}

cohort.addEventListener('input', updateScenario);
updateScenario();
control.hidden = false;

const share = document.querySelector('#split-share');
const percent = document.querySelector('#split-percent');
const splitResult = document.querySelector('#split-result');
const splitCounts = document.querySelector('#split-counts');
const splitStatistic = document.querySelector('#split-statistic');
const splitControl = document.querySelector('#split-control');
const impressions = 1000;
const expectedPerHeadline = impressions / 2;
const chiSquareCutoff = 3.841458820694124;

function updateTrafficSplit() {
  const headlineA = Math.round(impressions * share.valueAsNumber / 100);
  const headlineB = impressions - headlineA;
  const statistic = ((headlineA - expectedPerHeadline) ** 2 + (headlineB - expectedPerHeadline) ** 2)
    / expectedPerHeadline;

  percent.value = `${share.valueAsNumber}%`;
  share.setAttribute('aria-valuetext', `${percent.value} assigned to headline A`);
  splitResult.textContent = statistic >= chiSquareCutoff ? 'Flag for review' : 'No allocation flag';
  splitCounts.textContent = `${format.format(headlineA)} impressions for A, ${format.format(headlineB)} for B`;
  splitStatistic.textContent = statistic.toFixed(2);
}

share.addEventListener('input', updateTrafficSplit);
updateTrafficSplit();
splitControl.hidden = false;
