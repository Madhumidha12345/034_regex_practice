let btn = document.getElementById("button");

if (btn) {
    btn.onclick = function () {

        let name = document.getElementById("nameId");
        let res = document.getElementById("result");

        let reg = /^[a-z]{5,}$/i;

        if (reg.test(name.value)) {
            res.innerText = "Correct " + name.value;
            name.style.borderColor = "green";
        } else {
            res.innerText = "Wrong";
            name.style.borderColor = "red";
        }

    };
}