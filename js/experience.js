const companiesData = [
  {
    role: 'Software Engineer',
    company: 'B2B Payments',
    period: 'Sep 2025 — Dec 2026 · 1 yr 4 mos',
    items: [
      {
        num: '#01',
        theme: 'badge-theme-1',
        passCode: 'PASS // CORE-PAYMENTS',
        title: 'Worked on payment and verification endpoints',
        desc: 'Wrote backend code in Go and frontend modules in TypeScript across a Procure-to-Pay system with 10+ microservices. Handled payment flows, gateway integrations, and verification endpoints.',
        tags: ['Go', 'TypeScript', 'Microservices', 'Bitbucket']
      },
      {
        num: '#02',
        theme: 'badge-theme-2',
        passCode: 'PASS // FULLSTACK-FLOWS',
        title: 'Shipped features across the database and UI',
        desc: 'Completed 3 features and 20+ smaller tasks from start to finish. Built a dynamic form flow on the frontend, wrote database migrations and queries, and updated feature flags, email templates, and password rules.',
        tags: ['SQL Migrations', 'Dynamic Forms', 'Feature Flags']
      },
      {
        num: '#03',
        theme: 'badge-theme-3',
        passCode: 'PASS // RELIABILITY-QA',
        title: 'Wrote unit tests and API docs',
        desc: 'Mocked dependencies with Mockery, kept backend unit tests running, and documented endpoints with Swaggo. Also picked up the basics of gRPC calls, Kafka events, and Docker while working inside a distributed setup.',
        tags: ['Mockery', 'Swaggo', 'gRPC', 'Kafka', 'Docker']
      }
    ]
  }
  // Future 2nd role goes here
];

const companyNodes = document.querySelectorAll('.timeline-company');
const companyTabs = document.querySelectorAll('.company-node-btn');
const pillGroups = document.querySelectorAll('.exp-pill-group');

const idFlipper = document.getElementById('idFlipper');
const idCard = document.getElementById('idCard');
const idInnerPanel = document.getElementById('idInnerPanel');
const idContentSwap = document.getElementById('idContentSwap');

const idFrontNum = document.getElementById('idFrontNum');
const idFrontTopic = document.getElementById('idFrontTopic');

const idRole = document.getElementById('idRole');
const idCompany = document.getElementById('idCompany');
const idPeriod = document.getElementById('idPeriod');
const idNum = document.getElementById('idNum');
const idTitle = document.getElementById('idTitle');
const idDesc = document.getElementById('idDesc');
const idTags = document.getElementById('idTags');
const idPassCode = document.getElementById('idPassCode');

let activeCompanyIdx = 0;
let activeItemIdx = 0;
let swapTimer = null;

function applyCardData(companyObj, itemObj) {
  if (idFrontNum) idFrontNum.textContent = itemObj.num;
  if (idFrontTopic) idFrontTopic.textContent = itemObj.title;

  if (idRole) idRole.textContent = companyObj.role;
  if (idCompany) idCompany.textContent = companyObj.company;
  if (idPeriod) idPeriod.textContent = companyObj.period;
  if (idNum) idNum.textContent = itemObj.num;
  if (idTitle) idTitle.textContent = itemObj.title;
  if (idDesc) idDesc.textContent = itemObj.desc;
  if (idPassCode) idPassCode.textContent = itemObj.passCode;

  if (idTags) {
    idTags.innerHTML = itemObj.tags
      .map(function (tag) {
        return '<span>' + tag + '</span>';
      })
      .join('');
  }
}

function animateInnerPanelHeight(updateFn) {
  if (!idInnerPanel) {
    updateFn();
    return;
  }
  const prevHeight = idInnerPanel.offsetHeight;
  updateFn();
  idInnerPanel.style.height = 'auto';
  const nextHeight = idInnerPanel.offsetHeight;
  idInnerPanel.style.height = prevHeight + 'px';
  void idInnerPanel.offsetHeight;
  idInnerPanel.style.height = nextHeight + 'px';
}

if (idInnerPanel) {
  idInnerPanel.addEventListener('transitionend', function (e) {
    if (e.propertyName === 'height') {
      idInnerPanel.style.height = 'auto';
    }
  });
}

function selectMilestone(companyIdx, itemIdx, flipToBack = true) {
  const companyObj = companiesData[companyIdx];
  if (!companyObj || !companyObj.items[itemIdx] || !idCard) return;

  const isSame = companyIdx === activeCompanyIdx && itemIdx === activeItemIdx;
  activeCompanyIdx = companyIdx;
  activeItemIdx = itemIdx;
  const itemObj = companyObj.items[itemIdx];

  // 1. Highlight active milestone pill
  pillGroups.forEach(function (group) {
    const gIdx = Number(group.getAttribute('data-company-panel'));
    if (gIdx === companyIdx) {
      const pills = group.querySelectorAll('.exp-pill');
      pills.forEach(function (pill, pIdx) {
        const isMatch = pIdx === itemIdx;
        pill.classList.toggle('is-active', isMatch);
        pill.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
    }
  });

  // 2. Update back badge color theme
  idCard.classList.remove('badge-theme-1', 'badge-theme-2', 'badge-theme-3');
  idCard.classList.add(itemObj.theme);

  // 3. Flip to back only when user clicks a milestone pill
  clearTimeout(swapTimer);
  if (flipToBack) {
    if (idFlipper) idFlipper.classList.add('is-flipped');
    if (isSame) return;

    if (idContentSwap) idContentSwap.classList.add('is-leaving');
    swapTimer = setTimeout(function () {
      animateInnerPanelHeight(function () {
        applyCardData(companyObj, itemObj);
      });
      if (idContentSwap) idContentSwap.classList.remove('is-leaving');
    }, 170);
  } else {
    if (idFlipper) idFlipper.classList.remove('is-flipped');
    if (idContentSwap) idContentSwap.classList.remove('is-leaving');
    if (idInnerPanel) idInnerPanel.style.height = 'auto';
    applyCardData(companyObj, itemObj);
  }
}

// Company node ONLY toggles its left milestone branch (does NOT flip ID card)
companyTabs.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const cIdx = Number(btn.getAttribute('data-company'));
    const targetNode = document.querySelector(`.timeline-company[data-company-node="${cIdx}"]`);
    const willOpen = targetNode ? !targetNode.classList.contains('is-open') : true;

    companyNodes.forEach(function (node) {
      const nIdx = Number(node.getAttribute('data-company-node'));
      const openState = nIdx === cIdx ? willOpen : false;
      node.classList.toggle('is-open', openState);
    });

    companyTabs.forEach(function (tab) {
      const tIdx = Number(tab.getAttribute('data-company'));
      const isTarget = tIdx === cIdx;
      tab.classList.toggle('is-active', isTarget);
      tab.setAttribute('aria-expanded', isTarget && willOpen ? 'true' : 'false');
    });

    // If switching to a different company, load its first item data without flipping
    if (cIdx !== activeCompanyIdx && companiesData[cIdx]) {
      selectMilestone(cIdx, 0, false);
    }
  });
});

// Milestone pill click updates details & flips ID card
pillGroups.forEach(function (group) {
  const cIdx = Number(group.getAttribute('data-company-panel'));
  const pills = group.querySelectorAll('.exp-pill');
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      const iIdx = Number(pill.getAttribute('data-item'));
      selectMilestone(cIdx, iIdx, true);
    });
  });
});

// Click or keyboard flip on the hanging ID card itself
if (idFlipper) {
  idFlipper.addEventListener('click', function () {
    idFlipper.classList.toggle('is-flipped');
  });

  idFlipper.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      idFlipper.click();
    }
  });
}

// Reset back to #01 & front portrait face whenever user leaves #experience
window.resetExperienceSection = function () {
  const isFlipped = idFlipper && idFlipper.classList.contains('is-flipped');
  const firstNode = document.querySelector('.timeline-company[data-company-node="0"]');
  const isFirstClosed = firstNode && !firstNode.classList.contains('is-open');

  if (activeCompanyIdx !== 0 || activeItemIdx !== 0 || isFlipped || isFirstClosed) {
    companyNodes.forEach(function (node) {
      const nIdx = Number(node.getAttribute('data-company-node'));
      node.classList.toggle('is-open', nIdx === 0);
    });
    companyTabs.forEach(function (tab) {
      const tIdx = Number(tab.getAttribute('data-company'));
      tab.classList.toggle('is-active', tIdx === 0);
      tab.setAttribute('aria-expanded', tIdx === 0 ? 'true' : 'false');
    });
    selectMilestone(0, 0, false);
  }
};
