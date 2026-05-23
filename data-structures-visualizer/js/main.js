/* ==========================================================================
   DSA VISUALIZER - MAIN CONTROLLER
   Author: Matheus Oliveira da Silva
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --------------------------------------------------------------------------
  // 01. NAVIGATION CONTROLLER & DATA STATE
  // --------------------------------------------------------------------------
  let currentTab = 'sorting'; // 'sorting', 'stack', 'queue', 'bst'
  
  const visualizer = new SortingVisualizer();
  const stackVis = new StackVisualizer('visualizer-container');
  const queueVis = new QueueVisualizer('visualizer-container');
  const bstVis = new BSTVisualizer('visualizer-container');

  const tabs = document.querySelectorAll('.nav-btn');
  const controlGroups = document.querySelectorAll('.control-group');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle nav btn classes
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const tabTarget = tab.getAttribute('data-tab');
      currentTab = tabTarget;
      
      // Toggle controls visibility
      controlGroups.forEach(g => g.style.display = 'none');
      
      const activeControls = document.getElementById(`${tabTarget}-controls`);
      if (activeControls) {
        activeControls.style.display = 'flex';
      }
      
      // Initialize viewports
      resetViewport();
    });
  });

  // --------------------------------------------------------------------------
  // 02. SPEED CONTROL SLIDER
  // --------------------------------------------------------------------------
  const speedSlider = document.getElementById('speed-slider');
  const speedDisplay = document.getElementById('speed-display');
  let animationSpeed = 300; // ms

  speedSlider.addEventListener('input', (e) => {
    animationSpeed = parseInt(e.target.value);
    speedDisplay.textContent = `${animationSpeed}ms`;
  });

  // --------------------------------------------------------------------------
  // 03. SORTING ALGORITHMS VIEWER & ANIMATOR
  // --------------------------------------------------------------------------
  const algoSelect = document.getElementById('algo-select');
  const btnGenerate = document.getElementById('btn-generate');
  const btnSort = document.getElementById('btn-sort');
  const container = document.getElementById('visualizer-container');

  let sortingSteps = [];
  let isSorting = false;
  let animationTimeout = null;

  // Sorting metadata details
  const algoMeta = {
    bubble: {
      desc: 'O Bubble Sort é um algoritmo simples que percorre a lista repetidamente, compara elementos adjacentes e os troca se estiverem na ordem incorreta. É conhecido pela sua simplicidade, mas tem baixo desempenho em arrays grandes.',
      best: 'O(n)',
      avg: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)'
    },
    selection: {
      desc: 'O Selection Sort divide o array em duas partes: a parte ordenada e a parte não ordenada. Ele encontra repetidamente o menor elemento na sublista não ordenada e o move para o início da lista ordenada.',
      best: 'O(n²)',
      avg: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)'
    },
    insertion: {
      desc: 'O Insertion Sort constrói o array final ordenado um elemento por vez. Ele é muito eficiente para conjuntos de dados pequenos ou que já estejam quase ordenados de forma preliminar.',
      best: 'O(n)',
      avg: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)'
    },
    merge: {
      desc: 'O Merge Sort é um algoritmo baseado no paradigma de dividir para conquistar. Ele divide o array recursivamente pela metade até obter subarrays unitários, ordena e mescla (combina) de forma coordenada.',
      best: 'O(n log n)',
      avg: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)'
    },
    quick: {
      desc: 'O Quick Sort escolhe um elemento como pivô e particiona o array ao redor do pivô selecionado, movendo elementos menores para a esquerda e maiores para a direita de forma recursiva.',
      best: 'O(n log n)',
      avg: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n)'
    }
  };

  function updateAlgoDetails() {
    const algo = algoSelect.value;
    const meta = algoMeta[algo];
    
    document.getElementById('algo-details').innerHTML = `<p>${meta.desc}</p>`;
    document.getElementById('comp-best').textContent = meta.best;
    document.getElementById('comp-avg').textContent = meta.avg;
    document.getElementById('comp-worst').textContent = meta.worst;
    document.getElementById('comp-space').textContent = meta.space;
  }

  algoSelect.addEventListener('change', updateAlgoDetails);

  function resetViewport() {
    // Clear animations
    isSorting = false;
    if (animationTimeout) clearTimeout(animationTimeout);
    
    // Enable buttons
    btnSort.disabled = false;
    btnGenerate.disabled = false;

    // Reset components based on current tab
    container.innerHTML = '';
    
    if (currentTab === 'sorting') {
      updateAlgoDetails();
      const currentArray = visualizer.generateRandomArray();
      renderSortingArray(currentArray);
    } else if (currentTab === 'stack') {
      stackVis.clear();
      document.getElementById('algo-details').innerHTML = '<p>Uma <strong>Pilha (Stack)</strong> funciona sob a regra do LIFO (Last In, First Out). O último item a entrar é o primeiro a ser retirado. Útil em pilhas de chamadas recursivas, retrocessos (backtracking) e navegadores.</p>';
      resetComplexities('O(1)', 'O(1)', 'O(n)', 'O(n)');
    } else if (currentTab === 'queue') {
      queueVis.clear();
      document.getElementById('algo-details').innerHTML = '<p>Uma <strong>Fila (Queue)</strong> funciona com a lógica FIFO (First In, First Out). Elementos entram por trás e saem pela frente. Essencial em filas de impressora, processamento assíncrono e bufferes.</p>';
      resetComplexities('O(1)', 'O(1)', 'O(n)', 'O(n)');
    } else if (currentTab === 'bst') {
      bstVis.clear();
      document.getElementById('algo-details').innerHTML = '<p>Uma <strong>Árvore Binária de Busca (BST)</strong> organiza nós de forma hierárquica. O nó filho à esquerda é menor que o pai, e o nó à direita é maior. Permite buscas rápidas e ordenação natural.</p>';
      resetComplexities('O(log n)', 'O(log n)', 'O(n)', 'O(n)');
    }
  }

  function resetComplexities(best, avg, worst, space) {
    document.getElementById('comp-best').textContent = best;
    document.getElementById('comp-avg').textContent = avg;
    document.getElementById('comp-worst').textContent = worst;
    document.getElementById('comp-space').textContent = space;
  }

  function renderSortingArray(arr, compare = [], swap = [], sorted = []) {
    container.innerHTML = '';
    const barWrap = document.createElement('div');
    barWrap.className = 'bar-container';

    arr.forEach((val, idx) => {
      const bar = document.createElement('div');
      bar.className = 'array-bar';
      bar.style.height = `${val}%`;
      
      // Label inner value for large widths
      if (arr.length <= 40) {
        bar.textContent = val;
      }

      // Add styles based on state
      if (sorted.includes(idx)) {
        bar.classList.add('bar--sorted');
      } else if (swap.includes(idx)) {
        bar.classList.add('bar--swap');
      } else if (compare.includes(idx)) {
        bar.classList.add('bar--compare');
      } else {
        bar.classList.add('bar--default');
      }

      barWrap.appendChild(bar);
    });

    container.appendChild(barWrap);
  }

  btnGenerate.addEventListener('click', () => {
    resetViewport();
  });

  btnSort.addEventListener('click', () => {
    if (isSorting) return;
    
    isSorting = true;
    btnSort.disabled = true;
    btnGenerate.disabled = true;

    const algo = algoSelect.value;
    const sourceArray = [...visualizer.array];

    if (algo === 'bubble') sortingSteps = visualizer.bubbleSort(sourceArray);
    else if (algo === 'selection') sortingSteps = visualizer.selectionSort(sourceArray);
    else if (algo === 'insertion') sortingSteps = visualizer.insertionSort(sourceArray);
    else if (algo === 'merge') sortingSteps = visualizer.mergeSort(sourceArray);
    else if (algo === 'quick') sortingSteps = visualizer.quickSort(sourceArray);

    playSortingAnimation(0);
  });

  function playSortingAnimation(stepIdx) {
    if (!isSorting || stepIdx >= sortingSteps.length) {
      isSorting = false;
      btnSort.disabled = false;
      btnGenerate.disabled = false;
      return;
    }

    const currentStep = sortingSteps[stepIdx];
    renderSortingArray(currentStep.array, currentStep.compare, currentStep.swap, currentStep.sorted);

    animationTimeout = setTimeout(() => {
      playSortingAnimation(stepIdx + 1);
    }, animationSpeed);
  }

  // --------------------------------------------------------------------------
  // 04. DATA STRUCTURE CONTROLS (STACK, QUEUE, BST)
  // --------------------------------------------------------------------------
  
  // STACK ACTION BUTTONS
  const stackInput = document.getElementById('stack-input');
  document.getElementById('btn-stack-push').addEventListener('click', () => {
    const val = parseInt(stackInput.value);
    if (isNaN(val)) return;
    if (stackVis.push(val)) {
      stackInput.value = '';
    }
  });

  document.getElementById('btn-stack-pop').addEventListener('click', () => {
    stackVis.pop();
  });

  document.getElementById('btn-stack-clear').addEventListener('click', () => {
    stackVis.clear();
  });

  // QUEUE ACTION BUTTONS
  const queueInput = document.getElementById('queue-input');
  document.getElementById('btn-queue-enqueue').addEventListener('click', () => {
    const val = parseInt(queueInput.value);
    if (isNaN(val)) return;
    if (queueVis.enqueue(val)) {
      queueInput.value = '';
    }
  });

  document.getElementById('btn-queue-dequeue').addEventListener('click', () => {
    queueVis.dequeue();
  });

  document.getElementById('btn-queue-clear').addEventListener('click', () => {
    queueVis.clear();
  });

  // BST ACTION BUTTONS
  const bstInput = document.getElementById('bst-input');
  document.getElementById('btn-bst-insert').addEventListener('click', () => {
    const val = parseInt(bstInput.value);
    if (isNaN(val)) return;
    bstVis.insert(val);
    bstInput.value = '';
  });

  document.getElementById('btn-bst-search').addEventListener('click', () => {
    const val = parseInt(bstInput.value);
    if (isNaN(val)) return;
    bstVis.search(val);
    bstInput.value = '';
  });

  document.getElementById('btn-bst-clear').addEventListener('click', () => {
    bstVis.clear();
  });

  // --------------------------------------------------------------------------
  // 05. INITIAL BOOTSTRAP
  // --------------------------------------------------------------------------
  resetViewport();
  
  // Trigger layout calculations on resizing
  window.addEventListener('resize', () => {
    if (currentTab === 'bst') {
      bstVis.render();
    }
  });

});
