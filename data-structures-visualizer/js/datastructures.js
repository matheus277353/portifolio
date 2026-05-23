/* ==========================================================================
   DATA STRUCTURES (STACK, QUEUE, BST) IMPLEMENTATION & GRAPHICS
   Author: Matheus Oliveira da Silva
   ========================================================================== */

// --------------------------------------------------------------------------
// 01. STACK VISUALIZER
// --------------------------------------------------------------------------
class StackVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.items = [];
    this.maxSize = 10;
  }

  render() {
    this.container.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'stack-wrapper';
    
    this.items.forEach((val) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'stack-item';
      itemEl.textContent = val;
      wrapper.appendChild(itemEl);
    });
    
    this.container.appendChild(wrapper);
  }

  push(val) {
    if (this.items.length >= this.maxSize) {
      alert('Pilha cheia! Estouro de Pilha (Stack Overflow).');
      return false;
    }
    this.items.push(val);
    this.render();
    return true;
  }

  pop() {
    if (this.items.length === 0) {
      alert('Pilha vazia! Subfluxo de Pilha (Stack Underflow).');
      return null;
    }
    
    const wrapper = this.container.querySelector('.stack-wrapper');
    const lastItem = wrapper?.lastElementChild;
    
    if (lastItem) {
      lastItem.classList.add('pop-out');
      setTimeout(() => {
        this.items.pop();
        this.render();
      }, 250);
    } else {
      this.items.pop();
      this.render();
    }
  }

  clear() {
    this.items = [];
    this.render();
  }
}

// --------------------------------------------------------------------------
// 02. QUEUE VISUALIZER
// --------------------------------------------------------------------------
class QueueVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.items = [];
    this.maxSize = 12;
  }

  render() {
    this.container.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'queue-wrapper';
    
    this.items.forEach((val) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'queue-item';
      itemEl.textContent = val;
      wrapper.appendChild(itemEl);
    });
    
    this.container.appendChild(wrapper);
  }

  enqueue(val) {
    if (this.items.length >= this.maxSize) {
      alert('Fila cheia! Estouro de Fila.');
      return false;
    }
    this.items.push(val);
    this.render();
    return true;
  }

  dequeue() {
    if (this.items.length === 0) {
      alert('Fila vazia! Subfluxo de Fila.');
      return null;
    }
    
    const wrapper = this.container.querySelector('.queue-wrapper');
    const firstItem = wrapper?.firstElementChild;
    
    if (firstItem) {
      firstItem.classList.add('dequeue-out');
      setTimeout(() => {
        this.items.shift();
        this.render();
      }, 250);
    } else {
      this.items.shift();
      this.render();
    }
  }

  clear() {
    this.items = [];
    this.render();
  }
}

// --------------------------------------------------------------------------
// 03. BINARY SEARCH TREE (BST) VISUALIZER
// --------------------------------------------------------------------------
class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = 0;
    this.y = 0;
  }
}

class BSTVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.root = null;
  }

  insert(val) {
    const newNode = new BSTNode(val);
    if (!this.root) {
      this.root = newNode;
    } else {
      this.insertNode(this.root, newNode);
    }
    this.render();
  }

  insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (!node.left) {
        node.left = newNode;
      } else {
        this.insertNode(node.left, newNode);
      }
    } else if (newNode.value > node.value) {
      if (!node.right) {
        node.right = newNode;
      } else {
        this.insertNode(node.right, newNode);
      }
    }
    // Duplicate values are ignored in standard simple BST
  }

  clear() {
    this.root = null;
    this.render();
  }

  // Draw the BST recursively using SVG
  render() {
    this.container.innerHTML = '';
    if (!this.root) {
      this.container.innerHTML = '<p style="color: var(--text-muted); font-family: var(--font-mono);">Árvore Binária Vazia. Insira um nó!</p>';
      return;
    }

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'bst-svg');
    
    // Initial size calculations based on viewport size
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 400;

    // Recursively calculate coordinates of all nodes
    this.calculatePositions(this.root, width / 2, 40, width / 4, 60);
    
    // Draw connections (edges) first so they render behind nodes
    this.drawEdges(svg, this.root);
    
    // Draw node elements on top of connections
    this.drawNodes(svg, this.root);
    
    this.container.appendChild(svg);
  }

  calculatePositions(node, x, y, xSpacing, ySpacing) {
    if (!node) return;
    
    node.x = x;
    node.y = y;

    this.calculatePositions(node.left, x - xSpacing, y + ySpacing, xSpacing * 0.6, ySpacing);
    this.calculatePositions(node.right, x + xSpacing, y + ySpacing, xSpacing * 0.6, ySpacing);
  }

  drawEdges(svg, node) {
    if (!node) return;

    if (node.left) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', node.x);
      line.setAttribute('y1', node.y);
      line.setAttribute('x2', node.left.x);
      line.setAttribute('y2', node.left.y);
      line.setAttribute('class', 'bst-edge');
      line.setAttribute('id', `edge-${node.value}-${node.left.value}`);
      svg.appendChild(line);
      this.drawEdges(svg, node.left);
    }

    if (node.right) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', node.x);
      line.setAttribute('y1', node.y);
      line.setAttribute('x2', node.right.x);
      line.setAttribute('y2', node.right.y);
      line.setAttribute('class', 'bst-edge');
      line.setAttribute('id', `edge-${node.value}-${node.right.value}`);
      svg.appendChild(line);
      this.drawEdges(svg, node.right);
    }
  }

  drawNodes(svg, node) {
    if (!node) return;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'bst-node-group');
    g.setAttribute('id', `node-group-${node.value}`);

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    circle.setAttribute('r', 18);
    circle.setAttribute('class', 'bst-node');
    circle.setAttribute('id', `node-${node.value}`);
    g.appendChild(circle);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y);
    text.setAttribute('class', 'bst-text');
    text.textContent = node.value;
    g.appendChild(text);

    svg.appendChild(g);

    this.drawNodes(svg, node.left);
    this.drawNodes(svg, node.right);
  }

  // Animation search path
  async search(val) {
    if (!this.root) return;
    
    this.render(); // Clear any previous search highlight
    let current = this.root;
    
    while (current) {
      const nodeCircle = document.getElementById(`node-${current.value}`);
      if (nodeCircle) {
        nodeCircle.classList.add('searching');
      }
      
      // Delay to watch step by step search pathing
      await new Promise(resolve => setTimeout(resolve, 800));

      if (val === current.value) {
        if (nodeCircle) {
          nodeCircle.classList.remove('searching');
          nodeCircle.classList.add('found');
        }
        return true;
      }
      
      if (nodeCircle) {
        nodeCircle.classList.remove('searching');
      }

      if (val < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    alert(`Valor ${val} não encontrado na Árvore.`);
    return false;
  }
}
