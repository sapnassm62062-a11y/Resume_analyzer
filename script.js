function analyzeResume(){

    let resume =
    document.getElementById("resume").value.toLowerCase();

    let skills = [
        "python",
        "sql",
        "excel",
        "power bi",
        "tableau",
        "machine learning",
        "html",
        "css",
        "javascript"
    ];

    let foundSkills = [];
    let score = 0;

    skills.forEach(skill => {

        if(resume.includes(skill)){
            foundSkills.push(skill);
            score += 10;
        }

    });

    if(score > 100){
        score = 100;
    }

    document.getElementById("result").innerHTML = `
        <h2>ATS Score: ${score}/100</h2>
        <p><strong>Skills Found:</strong> ${foundSkills.join(", ")}</p>
    `;
}
