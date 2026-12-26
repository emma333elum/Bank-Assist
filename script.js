// BANKASSIST - Main JavaScript

function startComplaint() {
    let existingForm = document.getElementById("complaintModal");

    if (existingForm) {
        existingForm.style.display = "flex";
        return;
    }

    const modal = document.createElement("div");
    modal.id = "complaintModal";

    modal.innerHTML = `
        <div style="
            background:white;
            padding:25px;
            border-radius:15px;
            width:90%;
            max-width:450px;
            color:#202923;
        ">
            <h2>Submit a Complaint</h2>
            <p>Tell us about the issue you're experiencing.</p>

            <form id="complaintForm">
                <label>Full Name</label>
                <input type="text" id="customerName"
                    placeholder="Enter your name" required>

                <br><br>

                <label>Email Address</label>
                <input type="email" id="customerEmail"
                    placeholder="Enter your email" required>

                <br><br>

                <label>Complaint Category</label>
                <select id="complaintCategory" required>
                    <option value="">Select category</option>
                    <option>Failed Transaction</option>
                    <option>Card Issues</option>
                    <option>Mobile Banking</option>
                    <option>Account Services</option>
                    <option>Other</option>
                </select>

                <br><br>

                <label>Complaint Details</label>
                <textarea id="complaintDetails"
                    placeholder="Describe your complaint"
                    required></textarea>

                <br><br>

                <button type="submit">Submit Complaint</button>
                <button type="button" onclick="closeComplaint()">
                    Cancel
                </button>
            </form>
        </div>
    `;

    Object.assign(modal.style, {
        position: "fixed",
        inset: "0",
        background: "rgba(0,0,0,0.65)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: "9999",
        overflowY: "auto",
        padding: "20px"
    });

    document.body.appendChild(modal);

    document.getElementById("complaintForm").addEventListener(
        "submit",
        function(event) {
            event.preventDefault();

            alert("Your form is working! Database submission will be added next.");
            closeComplaint();
        }
    );
}

function closeComplaint() {
    const modal = document.getElementById("complaintModal");

    if (modal) {
        modal.remove();
    }
}

function trackComplaint() {
    alert("Complaint tracking is coming soon!");
}

console.log("BANKASSIST is running.");
