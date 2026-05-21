function generateResume() {

    
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("experience").value;

    
    document.getElementById("r-name").innerText = name;
    document.getElementById("r-email").innerText = email;
    document.getElementById("r-phone").innerText = phone;
    document.getElementById("r-address").innerText = address;
    document.getElementById("r-education").innerText = education;
    document.getElementById("r-skills").innerText = skills;
    document.getElementById("r-experience").innerText = experience;
}