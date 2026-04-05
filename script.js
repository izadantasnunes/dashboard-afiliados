
const rangeData = {
  "24h": {
    labels: ["00h","04h","08h","12h","16h","20h","Agora"],
    revenue: [1200,1800,2600,3900,4800,6200,7100],
    stats: { revenue: "R$ 41.280,00", actives: "158", activation: "46,2%", conversion: "4,2%" }
  },
  "7d": {
    labels: ["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"],
    revenue: [4500,5200,4800,6100,7500,8900,8200],
    stats: { revenue: "R$ 45.280,00", actives: "170", activation: "49,7%", conversion: "4,8%" }
  },
  "30d": {
    labels: ["S1","S2","S3","S4"],
    revenue: [18200,22400,24700,29800],
    stats: { revenue: "R$ 95.100,00", actives: "214", activation: "62,6%", conversion: "5,3%" }
  }
};

const channels = [
  { name: "Instagram", value: 45, color: "#E1306C" },
  { name: "WhatsApp", value: 30, color: "#25D366" },
  { name: "Telegram", value: 15, color: "#0088CC" },
  { name: "Tráfego Pago", value: 10, color: "#8A2BE2" }
];

const affiliates = [
  { name: "João Silva", status: "Ativo", sales: 145, revenue: "12.400" },
  { name: "Maria Souza", status: "Ativo", sales: 112, revenue: "9.800" },
  { name: "Ana Olive", status: "Inativo", sales: 0, revenue: "0" }
];

const topAffiliates = [
  { name: "João Silva", status: "Top Tier", sales: 145, revenue: 12400 },
  { name: "Maria Souza", status: "Em Crescimento", sales: 112, revenue: 9800 },
  { name: "Pedro Santos", status: "Top Tier", sales: 98, revenue: 8100 },
  { name: "Ana Oliveira", status: "Estável", sales: 76, revenue: 6200 }
];

const baseStatus = [
  { label: "Ativos (Vendendo)", value: 170, total: 342, color: "#10B981" },
  { label: "Onboarding (Novos)", value: 58, total: 342, color: "#38BDF8" },
  { label: "Inativos (+30 dias)", value: 114, total: 342, color: "#EF4444" }
];

const campaigns = [
  { title: "Promoção VIP Telegram", status: "Ativa", reach: "450k", conversion: "5,8%" },
  { title: "Lançamento Verão", status: "Ativa", reach: "1.2M", conversion: "3,2%" },
  { title: "Black Friday Prep", status: "Pausada", reach: "890k", conversion: "2,1%" }
];

const movements = [
  { title: "Venda #9921", value: "+ R$ 297,00", date: "Hoje, 10:30", cls: "positive" },
  { title: "Comissão João Silva", value: "- R$ 1.240,00", date: "Ontem", cls: "neutral" },
  { title: "Venda #9920", value: "+ R$ 297,00", date: "Ontem", cls: "positive" }
];

let revenueChart;
let channelChart;
let activeRange = "7d";

function initTabs() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const tab = btn.dataset.tab;
      document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
      document.getElementById(`view-${tab}`).classList.add("active");

      const titleMap = {
        dashboard: "Dashboard",
        carteira: "Afiliados",
        campanhas: "Campanhas",
        financeiro: "Financeiro"
      };
      document.getElementById("pageTitle").textContent = titleMap[tab];
    });
  });
}

function initRangeButtons() {
  document.querySelectorAll(".range-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".range-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeRange = btn.dataset.range;
      updateStats();
      renderRevenueChart();
    });
  });
}

function updateStats() {
  const stats = rangeData[activeRange].stats;
  document.getElementById("statRevenue").textContent = stats.revenue;
  document.getElementById("statActives").textContent = stats.actives;
  document.getElementById("statActivation").textContent = stats.activation;
  document.getElementById("statConversion").textContent = stats.conversion;
}

function renderRevenueChart() {
  const ctx = document.getElementById("revenueChart");
  if (!ctx) return;

  if (revenueChart) revenueChart.destroy();

  const current = rangeData[activeRange];
  revenueChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: current.labels,
      datasets: [{
        label: "Receita",
        data: current.revenue,
        borderColor: "#8A2BE2",
        backgroundColor: "rgba(138,43,226,.18)",
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: "#8A2BE2"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#fff" } }
      },
      scales: {
        x: {
          ticks: { color: "#9ca3af" },
          grid: { color: "rgba(255,255,255,.05)" }
        },
        y: {
          ticks: {
            color: "#9ca3af",
            callback: (value) => `R$ ${value/1000}k`
          },
          grid: { color: "rgba(255,255,255,.05)" }
        }
      }
    }
  });
}

function renderChannelChart() {
  const ctx = document.getElementById("channelChart");
  if (!ctx) return;

  if (channelChart) channelChart.destroy();

  channelChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: channels.map(c => c.name),
      datasets: [{
        data: channels.map(c => c.value),
        backgroundColor: channels.map(c => c.color),
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        legend: { display: false }
      }
    }
  });

  const legend = document.getElementById("channelLegend");
  legend.innerHTML = channels.map(item => `
    <div class="legend-row">
      <div class="legend-left">
        <span class="legend-dot" style="background:${item.color}"></span>
        <span>${item.name}</span>
      </div>
      <strong>${item.value}%</strong>
    </div>
  `).join("");
}

function renderTopAffiliates() {
  const el = document.getElementById("topAffiliates");
  el.innerHTML = topAffiliates.map(af => `
    <div class="list-item">
      <div class="list-user">
        <div class="avatar">${af.name.charAt(0)}</div>
        <div>
          <div>${af.name}</div>
          <div class="muted">${af.status}</div>
        </div>
      </div>
      <div style="text-align:right">
        <div class="strong-purple">R$ ${af.revenue.toLocaleString("pt-BR")}</div>
        <div class="strong-green">${af.sales} vendas</div>
      </div>
    </div>
  `).join("");
}

function renderBaseStatus() {
  const el = document.getElementById("baseStatus");
  el.innerHTML = baseStatus.map(item => `
    <div class="status-row">
      <div class="status-head">
        <span>${item.label}</span>
        <strong>${item.value}</strong>
      </div>
      <div class="progress">
        <div class="progress-bar" style="width:${(item.value/item.total)*100}%; background:${item.color}"></div>
      </div>
    </div>
  `).join("");
}

function renderAffiliateTable() {
  const tbody = document.getElementById("affiliateTable");
  tbody.innerHTML = affiliates.map(user => `
    <tr>
      <td>${user.name}</td>
      <td><span class="badge ${user.status === "Ativo" ? "active" : "inactive"}">${user.status}</span></td>
      <td>${user.sales}</td>
      <td class="strong-purple">R$ ${user.revenue}</td>
      <td>•••</td>
    </tr>
  `).join("");
}

function renderCampaigns() {
  const grid = document.getElementById("campaignGrid");
  grid.innerHTML = campaigns.map(c => `
    <article class="campaign-card">
      <span class="tag">${c.status}</span>
      <h3>${c.title}</h3>
      <div class="campaign-meta">
        <div><span>Alcance</span><strong>${c.reach}</strong></div>
        <div><span>Conversão</span><strong class="strong-green">${c.conversion}</strong></div>
      </div>
      <button class="secondary-btn">Gerir Criativos</button>
    </article>
  `).join("");
}

function renderMovements() {
  const list = document.getElementById("movementList");
  list.innerHTML = movements.map(item => `
    <div class="movement-item">
      <div>
        <div class="movement-title">${item.title}</div>
        <div class="movement-date">${item.date}</div>
      </div>
      <div class="movement-value ${item.cls}">${item.value}</div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initRangeButtons();
  updateStats();
  renderRevenueChart();
  renderChannelChart();
  renderTopAffiliates();
  renderBaseStatus();
  renderAffiliateTable();
  renderCampaigns();
  renderMovements();
});
