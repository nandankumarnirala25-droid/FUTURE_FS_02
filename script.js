const addLeadBtn = document.getElementById("addLeadBtn");

const modal = document.getElementById("leadModal");

const leadForm = document.getElementById("leadForm");

const leadTable = document.getElementById("leadTable");

let leads = JSON.parse(localStorage.getItem("leads")) || [];

/* OPEN MODAL */

addLeadBtn.addEventListener("click",()=>{

  modal.style.display="flex";

});

/* CLOSE MODAL */

window.addEventListener("click",(e)=>{

  if(e.target===modal){

    modal.style.display="none";

  }

});

/* SAVE LEAD */

leadForm.addEventListener("submit",(e)=>{

  e.preventDefault();

  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  const status = document.getElementById("status").value;

  const lead = {

    id:Date.now(),

    name,

    email,

    status

  };

  leads.push(lead);

  localStorage.setItem("leads",JSON.stringify(leads));

  renderLeads();

  leadForm.reset();

  modal.style.display="none";

});

/* DELETE LEAD */

function deleteLead(id){

  leads = leads.filter((lead)=>lead.id !== id);

  localStorage.setItem("leads",JSON.stringify(leads));

  renderLeads();

}

/* RENDER LEADS */

function renderLeads(){

  leadTable.innerHTML="";

  let contacted = 0;

  let converted = 0;

  leads.forEach((lead)=>{

    if(lead.status==="Contacted"){

      contacted++;

    }

    if(lead.status==="Converted"){

      converted++;

    }

    leadTable.innerHTML += `

      <tr>

        <td>${lead.name}</td>

        <td>${lead.email}</td>

        <td>${lead.status}</td>

        <td>

          <button class="delete-btn"

          onclick="deleteLead(${lead.id})">

          Delete

          </button>

        </td>

      </tr>

    `;

  });

  document.getElementById("totalLeads").innerText = leads.length;

  document.getElementById("contactedLeads").innerText = contacted;

  document.getElementById("convertedLeads").innerText = converted;

}

renderLeads();