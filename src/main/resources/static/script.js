document.addEventListener("DOMContentLoaded", () => {
  const ticketListBody = document.querySelector("#ticketList tbody");
  const addTicketModal = document.getElementById("addTicketModal");
  const addTicketForm = document.getElementById("addTicketForm");
  const editTicketModal = document.getElementById("editTicketModal");
  const editTicketForm = document.getElementById("editTicketForm");
  const editTicketIdInput = document.getElementById("editTicketId");

  // Custom Message Box Elements
  const messageBox = document.getElementById("messageBox");
  const messageBoxTitle = document.getElementById("messageBoxTitle");
  const messageBoxContent = document.getElementById("messageBoxContent");

  // Custom Confirmation Modal Elements
  const confirmationModal = document.getElementById("confirmationModal");
  const confirmationModalTitle = document.getElementById(
    "confirmationModalTitle"
  );
  const confirmationModalContent = document.getElementById(
    "confirmationModalContent"
  );
  const confirmYesButton = document.getElementById("confirmYesButton");
  const confirmNoButton = document.getElementById("confirmNoButton");
  let confirmCallback = null; // To store the callback for the confirmation

  // Report Modals
  const reportModal = document.getElementById("reportModal"); // Assuming you add this ID to the reports section's modal overlay
  const summaryStatusElement = document.getElementById("summaryStatus");
  const summaryPriorityElement = document.getElementById("summaryPriority");
  const utilizationReportElement = document.getElementById("utilizationReport");

  // Function to show custom message box
  window.showMessage = (title, message) => {
    messageBoxTitle.textContent = title;
    messageBoxContent.textContent = message;
    messageBox.classList.remove("hidden");
  };

  // Function to close custom message box
  window.closeMessageBox = () => {
    messageBox.classList.add("hidden");
  };

  // Function to show custom confirmation modal
  window.showConfirmation = (title, message, callback) => {
    confirmationModalTitle.textContent = title;
    confirmationModalContent.textContent = message;
    confirmCallback = callback; // Store the callback
    confirmationModal.classList.remove("hidden");
  };

  // Event listeners for confirmation buttons
  confirmYesButton.onclick = () => {
    if (confirmCallback) {
      confirmCallback(true);
    }
    confirmationModal.classList.add("hidden");
    confirmCallback = null; // Clear callback
  };

  confirmNoButton.onclick = () => {
    if (confirmCallback) {
      confirmCallback(false);
    }
    confirmationModal.classList.add("hidden");
    confirmCallback = null; // Clear callback
  };

  // Function to open the Add Ticket Modal
  window.openAddTicketModal = () => {
    addTicketForm.reset(); // Clear form fields when opening
    addTicketModal.classList.remove("hidden");
  };

  // Function to close the Add Ticket Modal
  window.closeAddTicketModal = () => {
    addTicketModal.classList.add("hidden");
  };

  // Function to open the Edit Ticket Modal (from toolbar)
  window.openEditTicketModal = () => {
    showMessage(
      "Info",
      'To edit a ticket, please use the "Edit" button next to the specific ticket in the table below.'
    );
  };

  // Function to delete ticket (from toolbar)
  window.deleteTicket = () => {
    showMessage(
      "Info",
      'To delete a ticket, please use the "Delete" button next to the specific ticket in the table below.'
    );
  };

  // Function to open the Report Modal and fetch reports
  window.openReportModal = () => {
    reportModal.classList.remove("hidden"); // Show the report modal
    fetchSummary("status");
    fetchSummary("priority");
    fetchUtilization();
  };

  // Function to close the Report Modal
  window.closeReportModal = () => {
    reportModal.classList.add("hidden");
  };

  // Function to fetch and display tickets
  async function fetchTickets() {
    try {
      // In this preview, we'll use mock data as there's no live backend
      // In your actual Spring Boot app, this will fetch from /api/tickets
      const response = await fetch("/api/tickets"); // This will fail in preview
      if (!response.ok) {
        // Fallback to mock data if backend not available (e.g., in canvas preview)
        console.warn("Backend not available, using mock data for tickets.");
        renderTickets(getMockTickets());
        return;
      }
      const tickets = await response.json();
      renderTickets(tickets);
    } catch (error) {
      console.error("Error fetching tickets:", error);
      // Show custom message box instead of alert
      showMessage(
        "Error",
        "Failed to load tickets. Please check the server or try again."
      );
      renderTickets(getMockTickets()); // Render mock data even on error
    }
  }

  // Mock Data for UI Preview
  function getMockTickets() {
    return [
      {
        ticketId: 1,
        title: "Website Login Issue",
        description: "User cannot log in.",
        status: "Open",
        priority: "High",
        category: "Support",
        assignedTo: "Alice",
      },
      {
        ticketId: 2,
        title: "Implement Dark Mode",
        description: "Add a dark theme.",
        status: "In Progress",
        priority: "Medium",
        category: "Feature Request",
        assignedTo: "Bob",
      },
      {
        ticketId: 3,
        title: "Database Connectivity Error",
        description: "App fails to connect to DB.",
        status: "Resolved",
        priority: "Critical",
        category: "Bug",
        assignedTo: "Charlie",
      },
      {
        ticketId: 4,
        title: "New User Onboarding Flow",
        description: "Improve user onboarding.",
        status: "Open",
        priority: "Low",
        category: "Feature Request",
        assignedTo: "Alice",
      },
    ];
  }

  // Function to render tickets in the table
  function renderTickets(tickets) {
    ticketListBody.innerHTML = ""; // Clear existing rows
    if (tickets.length === 0) {
      ticketListBody.innerHTML =
        '<tr><td colspan="7" class="table-cell-center">No tickets found.</td></tr>';
      return;
    }
    tickets.forEach((ticket) => {
      const row = `
                <tr id="ticket-${ticket.ticketId}">
                    <td>${ticket.ticketId}</td>
                    <td>${ticket.category}</td> <!-- Changed to category based on HTML -->
                    <td>${ticket.title}</td>
                    <td>${ticket.status}</td>
                    <td>${ticket.priority}</td>
                    <td>${ticket.assignedTo}</td>
                    <td class="table-actions">
                        <button onclick="editTicket(${ticket.ticketId})" class="action-btn-primary">Edit</button>
                        <button onclick="deleteTicketById(${ticket.ticketId})" class="action-btn-secondary">Delete</button>
                    </td>
                </tr>
            `;
      ticketListBody.insertAdjacentHTML("beforeend", row);
    });
  }

  // Add Ticket Form Submission
  addTicketForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(addTicketForm);
    const newTicket = Object.fromEntries(formData.entries());

    try {
      // In this preview, we'll simulate the API call
      // In your actual Spring Boot app, this will fetch from /api/tickets
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTicket),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const addedTicket = await response.json();
      console.log("Ticket added:", addedTicket);
      addTicketForm.reset(); // Clear form
      closeAddTicketModal(); // Close the modal
      fetchTickets(); // Refresh the list
      // Reports will be refreshed when the report modal is opened
    } catch (error) {
      console.error("Error adding ticket:", error);
      showMessage(
        "Error",
        "Failed to add ticket. (Backend not connected in preview)"
      );
    }
  });

  // Global function for Edit (accessible from HTML onclick in table row)
  window.editTicket = async (ticketId) => {
    try {
      // In this preview, we'll simulate fetching a ticket
      const response = await fetch(`/api/tickets/${ticketId}`); // This will fail in preview
      let ticket;
      if (!response.ok) {
        console.warn("Backend not available, using mock data for edit.");
        ticket = getMockTickets().find((t) => t.ticketId === ticketId);
        if (!ticket) {
          throw new Error("Mock ticket not found.");
        }
      } else {
        ticket = await response.json();
      }

      // Populate the edit form
      document.getElementById("editTicketId").value = ticket.ticketId;
      document.getElementById("editTitle").value = ticket.title;
      document.getElementById("editDescription").value = ticket.description;
      document.getElementById("editStatus").value = ticket.status;
      document.getElementById("editPriority").value = ticket.priority;
      document.getElementById("editCategory").value = ticket.category;
      document.getElementById("editAssignedTo").value = ticket.assignedTo;

      editTicketModal.classList.remove("hidden"); // Show the modal
    } catch (error) {
      console.error("Error fetching ticket for edit:", error);
      showMessage(
        "Error",
        "Failed to load ticket for editing. (Backend not connected in preview)"
      );
    }
  };

  // Global function for Delete (accessible from HTML onclick in table row)
  window.deleteTicketById = async (ticketId) => {
    // Renamed to avoid conflict with toolbar deleteTicket()
    showConfirmation(
      "Confirm Deletion",
      `Are you sure you want to delete ticket ID ${ticketId}?`,
      async (confirmed) => {
        if (!confirmed) {
          return;
        }
        try {
          // In this preview, we'll simulate the API call
          const response = await fetch(`/api/tickets/${ticketId}`, {
            method: "DELETE",
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          console.log(`Ticket ID ${ticketId} deleted.`);
          fetchTickets(); // Refresh the list
          // Reports will be refreshed when the report modal is opened
        } catch (error) {
          console.error("Error deleting ticket:", error);
          showMessage(
            "Error",
            "Failed to delete ticket. (Backend not connected in preview)"
          );
        }
      }
    );
  };

  // Edit Ticket Form Submission
  editTicketForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ticketId = document.getElementById("editTicketId").value;
    const formData = new FormData(editTicketForm);
    const updatedTicket = Object.fromEntries(formData.entries());
    // Remove ticketId from updatedTicket as it's in the URL
    delete updatedTicket.ticketId;

    try {
      // In this preview, we'll simulate the API call
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTicket),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const savedTicket = await response.json();
      console.log("Ticket updated:", savedTicket);
      closeEditModal(); // Close modal
      fetchTickets(); // Refresh the list
      // Reports will be refreshed when the report modal is opened
    } catch (error) {
      console.error("Error updating ticket:", error);
      showMessage(
        "Error",
        "Failed to update ticket. (Backend not connected in preview)"
      );
    }
  });

  window.closeEditModal = () => {
    editTicketModal.classList.add("hidden"); // Hide the modal
  };

  // --- Reporting Functions ---
  window.fetchSummary = async (groupBy) => {
    const targetElementId = `summary${
      groupBy.charAt(0).toUpperCase() + groupBy.slice(1)
    }`;
    const targetElement = document.getElementById(targetElementId);
    if (targetElement) {
      targetElement.innerHTML = "Loading...";
    }
    try {
      // In this preview, we'll simulate the API call
      const response = await fetch(`/api/reports/summary?groupBy=${groupBy}`); // This will fail in preview
      let summary;
      if (!response.ok) {
        console.warn("Backend not available, using mock data for summary.");
        summary = getMockSummary(groupBy);
      } else {
        summary = await response.json();
      }
      renderSummary(summary, targetElement);
    } catch (error) {
      console.error(`Error fetching summary by ${groupBy}:`, error);
      if (targetElement) {
        targetElement.innerHTML = `Failed to load ${groupBy} summary. (Backend not connected in preview)`;
      }
    }
  };

  // Mock Summary Data for UI Preview
  function getMockSummary(groupBy) {
    const mockTickets = getMockTickets();
    const summary = {};
    mockTickets.forEach((ticket) => {
      let key;
      if (groupBy === "status") key = ticket.status;
      else if (groupBy === "priority") key = ticket.priority;
      else if (groupBy === "category") key = ticket.category;
      else if (groupBy === "assignedTo") key = ticket.assignedTo;
      else key = "Unknown";

      summary[key] = (summary[key] || 0) + 1;
    });
    return summary;
  }

  function renderSummary(summary, element) {
    let html = "";
    if (Object.keys(summary).length === 0) {
      html = "<p>No data available for this summary.</p>";
    } else {
      for (const key in summary) {
        html += `<p><strong>${key}:</strong> ${summary[key]}</p>`;
      }
    }
    element.innerHTML = html;
  }

  window.fetchUtilization = async () => {
    const utilizationReportElement =
      document.getElementById("utilizationReport");
    utilizationReportElement.innerHTML = "Loading...";
    try {
      // In this preview, we'll simulate the API call
      const response = await fetch("/api/reports/utilization"); // This will fail in preview
      let utilization;
      if (!response.ok) {
        console.warn("Backend not available, using mock data for utilization.");
        utilization = getMockUtilization();
      } else {
        utilization = await response.json();
      }
      renderUtilization(utilization, utilizationReportElement);
    } catch (error) {
      console.error("Error fetching utilization report:", error);
      utilizationReportElement.innerHTML =
        "Failed to load utilization report. (Backend not connected in preview)";
    }
  };

  // Mock Utilization Data for UI Preview
  function getMockUtilization() {
    const mockTickets = getMockTickets();
    const totalTickets = mockTickets.length;
    const assignedTicketsCount = {};
    mockTickets.forEach((ticket) => {
      if (ticket.assignedTo !== "Unassigned") {
        assignedTicketsCount[ticket.assignedTo] =
          (assignedTicketsCount[ticket.assignedTo] || 0) + 1;
      }
    });

    const utilizationByAssignee = {};
    for (const assignee in assignedTicketsCount) {
      utilizationByAssignee[assignee] =
        (assignedTicketsCount[assignee] / totalTickets) * 100;
    }

    const overallAssignedTickets = Object.values(assignedTicketsCount).reduce(
      (sum, count) => sum + count,
      0
    );
    const overallUtilizationPercentage =
      (overallAssignedTickets / totalTickets) * 100;

    return {
      totalTickets: totalTickets,
      utilizationByAssignee: utilizationByAssignee,
      overallUtilizationPercentage: overallUtilizationPercentage,
    };
  }

  function renderUtilization(utilization, element) {
    let html = `
            <p><strong>Total Tickets:</strong> ${utilization.totalTickets}</p>
            <p><strong>Overall Utilization:</strong> ${utilization.overallUtilizationPercentage.toFixed(
              2
            )}%</p>
            <p><strong>Utilization by Assignee:</strong></p>
        `;
    if (Object.keys(utilization.utilizationByAssignee).length === 0) {
      html += `<p class="indent-4">No assignees with tickets.</p>`;
    } else {
      for (const assignee in utilization.utilizationByAssignee) {
        html += `<p class="indent-4">${assignee}: ${utilization.utilizationByAssignee[
          assignee
        ].toFixed(2)}%</p>`;
      }
    }
    element.innerHTML = html;
  }

  // Initial data load on page load
  fetchTickets();
  // Reports will be fetched when openReportModal is called
});