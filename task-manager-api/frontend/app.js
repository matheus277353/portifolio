/* ==========================================================================
   TASKFLOW - MAIN CONTROLLER
   Author: Matheus Oliveira da Silva
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 01. API BASE SETTINGS & ROUTING STATE
  // --------------------------------------------------------------------------
  const API_URL = ""; // Relative path matches root deployment paths
  let token = localStorage.getItem("taskflow_token") || null;
  let currentUser = null;
  let allTasks = [];
  let currentFilter = "all"; // "all", "pending", "completed"
  let currentPriorityFilter = "all"; // "all", "low", "medium", "high"

  const loader = document.getElementById("loader");
  const authScreen = document.getElementById("auth-screen");
  const dashboardScreen = document.getElementById("dashboard-screen");

  function showLoader() { if (loader) loader.style.display = "flex"; }
  function hideLoader() { if (loader) loader.style.display = "none"; }

  // Check initial route authentication
  async function initializeApp() {
    showLoader();
    if (token) {
      const success = await fetchUserProfile();
      if (success) {
        showDashboard();
      } else {
        logout();
      }
    } else {
      showAuth();
    }
    hideLoader();
  }

  function showAuth() {
    dashboardScreen.style.display = "none";
    authScreen.style.display = "flex";
  }

  function showDashboard() {
    authScreen.style.display = "none";
    dashboardScreen.style.display = "flex";
    
    // Set user visual badges
    document.getElementById("profile-username").textContent = currentUser.username;
    const initials = currentUser.username.substring(0, 2).toUpperCase();
    document.getElementById("user-avatar-letters").textContent = initials;
    
    // Fetch user items
    loadTasksDeck();
  }

  // --------------------------------------------------------------------------
  // 02. AUTHENTICATION SERVICES (SIGNUP, LOGIN, SESSION)
  // --------------------------------------------------------------------------
  async function fetchUserProfile() {
    try {
      const res = await fetch(`${API_URL}/api/users/me`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.status === 200) {
        currentUser = await res.json();
        return true;
      }
      return false;
    } catch (err) {
      console.error("Erro ao buscar dados do perfil:", err);
      return false;
    }
  }

  // Registration handler
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("reg-username").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const password = document.getElementById("reg-password").value.trim();

      showLoader();
      try {
        const res = await fetch(`${API_URL}/api/users/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email, password })
        });
        
        const data = await res.json();
        if (res.status === 201) {
          alert("Conta criada com sucesso! Faça login.");
          registerForm.reset();
          toggleAuthForm("login");
        } else {
          alert(data.detail || "Erro ao realizar cadastro.");
        }
      } catch (err) {
        alert("Erro de conexão com a API.");
      }
      hideLoader();
    });
  }

  // Login handler
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("login-username").value.trim();
      const password = document.getElementById("login-password").value.trim();

      showLoader();
      try {
        // OAuth2 Password Grant format uses x-www-form-urlencoded
        const formData = new URLSearchParams();
        formData.append("username", username);
        formData.append("password", password);

        const res = await fetch(`${API_URL}/api/users/login`, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: formData.toString()
        });

        const data = await res.json();
        if (res.status === 200) {
          token = data.access_token;
          localStorage.setItem("taskflow_token", token);
          
          await fetchUserProfile();
          showDashboard();
          loginForm.reset();
        } else {
          alert(data.detail || "Usuário ou senha incorretos.");
        }
      } catch (err) {
        alert("Erro de conexão com o servidor.");
      }
      hideLoader();
    });
  }

  // Toggle register/login card panels
  document.getElementById("go-to-register").addEventListener("click", (e) => {
    e.preventDefault();
    toggleAuthForm("register");
  });
  document.getElementById("go-to-login").addEventListener("click", (e) => {
    e.preventDefault();
    toggleAuthForm("login");
  });

  function toggleAuthForm(mode) {
    if (mode === "register") {
      loginForm.style.display = "none";
      registerForm.style.display = "flex";
    } else {
      registerForm.style.display = "none";
      loginForm.style.display = "flex";
    }
  }

  // Logout handler
  document.getElementById("btn-logout").addEventListener("click", logout);
  function logout() {
    token = null;
    currentUser = null;
    allTasks = [];
    localStorage.removeItem("taskflow_token");
    showAuth();
  }

  // --------------------------------------------------------------------------
  // 03. TASK MANAGEMENT DECK SERVICES
  // --------------------------------------------------------------------------
  async function loadTasksDeck() {
    showLoader();
    try {
      const res = await fetch(`${API_URL}/api/tasks`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.status === 200) {
        allTasks = await res.json();
        renderTasksGrid();
      }
    } catch (err) {
      console.error("Erro ao buscar tarefas:", err);
    }
    hideLoader();
  }

  function renderTasksGrid() {
    const deck = document.getElementById("tasks-deck-container");
    if (!deck) return;

    deck.innerHTML = "";

    // Apply front-end filtering rules
    let filtered = allTasks;

    if (currentFilter === "pending") {
      filtered = filtered.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
      filtered = filtered.filter(t => t.completed);
    }

    if (currentPriorityFilter !== "all") {
      filtered = filtered.filter(t => t.priority === currentPriorityFilter);
    }

    // Update count labels
    document.getElementById("tasks-count-summary").textContent = `Você possui ${filtered.length} tarefas pendentes/filtradas`;

    if (filtered.length === 0) {
      deck.innerHTML = `
        <div class="empty-state-notice" style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
          <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">📭</span>
          <p>Nenhuma tarefa encontrada neste filtro!</p>
        </div>
      `;
      return;
    }

    filtered.forEach(task => {
      const card = document.createElement("div");
      card.className = `task-card task-card--${task.priority} ${task.completed ? 'task-card--completed' : ''}`;
      
      const formattedDate = task.due_date ? new Date(task.due_date).toLocaleDateString("pt-BR", {
        day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"
      }) : "Sem prazo";

      card.innerHTML = `
        <div class="task-card__header">
          <div class="task-card__checkbox-wrap">
            <input type="checkbox" class="task-checkbox toggle-task-status" data-id="${task.id}" ${task.completed ? 'checked' : ''}>
          </div>
          <h3 class="task-card__title">${escapeHTML(task.title)}</h3>
        </div>
        <p class="task-card__desc">${escapeHTML(task.description || "Nenhuma descrição fornecida.")}</p>
        <div class="task-card__footer">
          <span class="task-badge badge--${task.priority}">${task.priority === "high" ? "Alta" : task.priority === "medium" ? "Média" : "Baixa"}</span>
          <span class="task-date">📅 ${formattedDate}</span>
          <div class="task-actions">
            <button class="action-btn btn-edit-task" data-id="${task.id}" title="Editar">✏️</button>
            <button class="action-btn btn-delete-task" data-id="${task.id}" title="Deletar">🗑️</button>
          </div>
        </div>
      `;

      deck.appendChild(card);
    });

    // Attach listeners dynamically
    attachCardListeners();
  }

  function attachCardListeners() {
    // Complete patch checks
    document.querySelectorAll(".toggle-task-status").forEach(chk => {
      chk.addEventListener("change", async (e) => {
        const taskId = e.target.getAttribute("data-id");
        const completed = e.target.checked;
        
        try {
          const res = await fetch(`${API_URL}/api/tasks/${taskId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ completed })
          });
          if (res.status === 200) {
            loadTasksDeck();
          }
        } catch (err) {
          alert("Falha ao salvar alteração.");
        }
      });
    });

    // Delete buttons
    document.querySelectorAll(".btn-delete-task").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        if (!confirm("Deseja realmente deletar esta tarefa?")) return;
        const taskId = e.target.getAttribute("data-id");
        
        try {
          const res = await fetch(`${API_URL}/api/tasks/${taskId}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
          });
          if (res.status === 204) {
            loadTasksDeck();
          }
        } catch (err) {
          alert("Falha ao deletar item.");
        }
      });
    });

    // Edit buttons
    document.querySelectorAll(".btn-edit-task").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const taskId = parseInt(e.target.getAttribute("data-id"));
        const task = allTasks.find(t => t.id === taskId);
        if (task) {
          openTaskModal(task);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 04. MODAL INTERACTIONS DIALOG SERVICES
  // --------------------------------------------------------------------------
  const taskModal = document.getElementById("task-modal");
  const taskForm = document.getElementById("task-form");
  const modalTitle = document.getElementById("modal-title");

  document.getElementById("btn-new-task").addEventListener("click", () => openTaskModal());
  document.getElementById("btn-modal-close").addEventListener("click", closeTaskModal);
  document.getElementById("btn-modal-cancel").addEventListener("click", closeTaskModal);

  function openTaskModal(task = null) {
    taskForm.reset();
    taskModal.style.display = "flex";

    if (task) {
      modalTitle.textContent = "Editar Tarefa";
      document.getElementById("task-id-field").value = task.id;
      document.getElementById("task-title").value = task.title;
      document.getElementById("task-desc").value = task.description || "";
      document.getElementById("task-priority").value = task.priority;
      
      if (task.due_date) {
        // Format ISO date for datetime-local value parameter
        const local = new Date(task.due_date).toISOString().slice(0, 16);
        document.getElementById("task-duedate").value = local;
      }
    } else {
      modalTitle.textContent = "Nova Tarefa";
      document.getElementById("task-id-field").value = "";
    }
  }

  function closeTaskModal() {
    taskModal.style.display = "none";
  }

  // Submit new/edited task
  taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const taskId = document.getElementById("task-id-field").value;
    const title = document.getElementById("task-title").value.trim();
    const description = document.getElementById("task-desc").value.trim();
    const priority = document.getElementById("task-priority").value;
    const dueDateInput = document.getElementById("task-duedate").value;
    
    const due_date = dueDateInput ? new Date(dueDateInput).toISOString() : null;

    const taskPayload = { title, description, priority, due_date };

    showLoader();
    try {
      let res;
      if (taskId) {
        // PUT edit request
        res = await fetch(`${API_URL}/api/tasks/${taskId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(taskPayload)
        });
      } else {
        // POST create request
        res = await fetch(`${API_URL}/api/tasks`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(taskPayload)
        });
      }

      if (res.status === 200 || res.status === 201) {
        closeTaskModal();
        loadTasksDeck();
      } else {
        const err = await res.json();
        alert(err.detail || "Erro ao salvar tarefa.");
      }
    } catch (err) {
      alert("Erro ao conectar com a API.");
    }
    hideLoader();
  });

  // --------------------------------------------------------------------------
  // 05. DECK FILTER CONTROLS LISTENERS
  // --------------------------------------------------------------------------
  
  // Status links in sidebar
  document.querySelectorAll(".sidebar-link").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".sidebar-link").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      
      currentFilter = e.target.getAttribute("data-filter");
      renderTasksGrid();
    });
  });

  // Priority select input filter
  const filterPrioritySelect = document.getElementById("filter-priority");
  if (filterPrioritySelect) {
    filterPrioritySelect.addEventListener("change", (e) => {
      currentPriorityFilter = e.target.value;
      renderTasksGrid();
    });
  }

  // Escape HTML helper
  function escapeHTML(str) {
    if (!str) return "";
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // Initialize!
  initializeApp();

});
