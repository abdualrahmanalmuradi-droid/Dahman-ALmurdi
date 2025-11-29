let attempts = 2;

function Login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();
    let msg = document.getElementById("message");

    if (user === "" || pass === "") {
        msg.textContent = "الرجاء إدخال اسم المستخدم وكلمة المرور";
        msg.style.color = "red";
        return;
    }

    
    let realUser = "dahman";
    let realPass = "12345";

    if (user === realUser && pass === realPass) {
        msg.textContent = "تم تسجيل الدخول بنجاح!";
        msg.style.color = "green";

        
        setTimeout(() => {
            window.location.href = "system.html";
        }, 800);

    } else {
        attempts--;
        if (attempts > 0) {
            msg.textContent = "كلمة المرور غير صحيحة! تبقى " + attempts + " محاولة.";
            msg.style.color = "red";
        } else {
            msg.textContent = "تم إغلاق النظام! حاول لاحقاً.";
            msg.style.color = "red";

         
            document.querySelector("button").disabled = true;

            setTimeout(() => {
                window.close();
            }, 1000);
        }
    }
}


let students = JSON.parse(localStorage.getItem("students")) || [];


if (document.getElementById("studentForm")) {

    document.getElementById("studentForm").addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let age = document.getElementById("age").value;
        let grade = document.getElementById("grade").value;
        let phone = document.getElementById("phone").value;

        let student = { name, age, grade, phone };

        students.push(student);
        localStorage.setItem("students", JSON.stringify(students));

        alert("تم تسجيل الطالب بنجاح!");
        this.reset();
    });
}


if (document.getElementById("studentsBody")) {
    let body = document.getElementById("studentsBody");

    body.innerHTML = "";
    students.forEach(s => {
        let row = `
            <tr>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.grade}</td>
                <td>${s.phone}</td>
            </tr>
        `;
        body.innerHTML += row;
    });
}
