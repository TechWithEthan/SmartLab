
/* SEARCH */

const searchInput = document.getElementById('searchInput');
const table = document.getElementById('employeeTable');

searchInput.addEventListener('keyup', function(){

    let filter = searchInput.value.toLowerCase();
    let rows = table.getElementsByTagName('tr');

    for(let i=1; i<rows.length; i++){

        let text = rows[i].textContent.toLowerCase();

        if(text.includes(filter)){
            rows[i].style.display='';
        }
        else{
            rows[i].style.display='none';
        }

    }

});

/* OPEN MODAL */

function openModal(){

    const modal = new bootstrap.Modal(
        document.getElementById('employeeModal')
    );

    modal.show();

}

/* ADD EMPLOYEE */

function addEmployee(){

    let name = document.getElementById('name').value;
    let department = document.getElementById('department').value;
    let performance = document.getElementById('performance').value;
    let tasks = document.getElementById('tasks').value;

    if(name === '' || department === '' || performance === '' || tasks === ''){

        alert('Please fill all fields');
        return;

    }

    let initials = name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase();

    let status = '';

    if(performance >= 80){
        status = 'Excellent';
    }
    else if(performance >= 60){
        status = 'Average';
    }
    else{
        status = 'Low';
    }

    let row = `

    <tr>

        <td>

            <div class="employee">

                <div class="avatar">${initials}</div>

                <div>
                    <h6 class="mb-0">${name}</h6>
                    <small class="text-muted">${name.toLowerCase().replace(' ','')}@eco.com</small>
                </div>

            </div>

        </td>

        <td>${department}</td>

        <td>

            <div class="progress">
                <div class="progress-bar bg-success" style="width:${performance}%"></div>
            </div>

        </td>

        <td>
            <span class="badge bg-success">${status}</span>
        </td>

        <td>${tasks} Completed</td>

        <td>

            <button class="btn btn-danger btn-sm" onclick="removeEmployee(this)">
                <i class="bi bi-trash"></i>
            </button>

        </td>

    </tr>

    `;

    document.getElementById('employeeBody').innerHTML += row;

    bootstrap.Modal
        .getInstance(document.getElementById('employeeModal'))
        .hide();

}

/* REMOVE EMPLOYEE */

function removeEmployee(button){

    if(confirm('Remove this employee?')){

        button.closest('tr').remove();

    }

}

/* CHART */

const ctx = document.getElementById('performanceChart');

new Chart(ctx, {

    type:'line',

    data:{

        labels:['Jan','Feb','Mar','Apr','May','Jun'],

        datasets:[{

            label:'Productivity',

            data:[65,72,78,84,88,92],

            borderColor:'#16a34a',

            backgroundColor:'rgba(34,197,94,0.2)',

            fill:true,

            tension:0.4

        }]

    },

    options:{

        responsive:true,

        plugins:{
            legend:{
                display:false
            }
        }

    }

});
