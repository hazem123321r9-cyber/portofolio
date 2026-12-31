// reveal cards first, so an error further down never hides the page
document.documentElement.classList.add("js");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".cards").forEach((el) => {
  observer.observe(el);
});
const navLinks = document.querySelectorAll(".nav_elements a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("nav_active"));
    link.classList.add("nav_active");
  });
});

let revenue_canvas = document.getElementById("revenue_chart");

let revenue_context = revenue_canvas.getContext("2d");
let revenue_gradient = revenue_context.createLinearGradient(0, 0, 0, 500);

revenue_gradient.addColorStop(0, "rgba(37, 99, 235, 0.30)");
revenue_gradient.addColorStop(1, "rgba(37, 99, 235, 0)");
let revenue_chart = window.Chart && new Chart(revenue_canvas, {
  type: "bar",

  data: {
    labels: [
      "HTML",
      "CSS",
      "JAVASCRIPT",
      "REACT",
      "SQLITE",
      "SQL",
      "POSTGRESQL",
    ],

    datasets: [
      {
        label: "Level",
        data: [100, 100, 100, 9, 10, 60, 5],
        borderWidth: 3,
        borderColor: "#2563eb",
        backgroundColor: revenue_gradient,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 7,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#2563eb",
        pointBorderWidth: 2,
        pointHoverBackgroundColor: "#2563eb",
        pointHoverBorderColor: "#ffffff",
        pointHoverBorderWidth: 3,
      },
    ],
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    scales: {
      x: {
        grid: {
          display: false,
        },
      },

      y: {
        beginAtZero: true,
        max: 100,

        grid: {
          color: "#c2d7f1",
        },

        ticks: {
          callback: function (value) {
            if (value >= 1000) {
              return "%" + value / 1000;
            }

            return "%" + value;
          },
        },
      },
    },

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#64748b",
        bodyColor: "#1e293b",

        borderColor: "#e2e8f0",
        borderWidth: 1,

        padding: 12,
        cornerRadius: 10,

        displayColors: false,

        callbacks: {
          label: function (context) {
            return (
              "level: %" +
              context.parsed.y.toLocaleString("en-US", {
                maximumFractionDigits: 2,
              })
            );
          },
        },
      },
    },
    animation: {
      duration: 1500,
      easing: "easeInOutQuart",
    },
  },
});
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});

const contactForm = document.getElementById("contact_form");

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const sendBtn = this.querySelector(".send_email");

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending...";

  try {
    await emailjs.sendForm("service_z84a7al", "template_gyz3e9g", this, {
      publicKey: "ZsTqiuLccRi1X77xI",
    });

    alert("Message sent successfully!");

    contactForm.reset();
  } catch (error) {
    console.error("EmailJS Error:", error);

    alert("Failed to send message. Please try again.");
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "send message";
  }
});
