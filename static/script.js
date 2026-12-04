const commentInput = document.getElementById("comment");
const analyzeBtn = document.getElementById("analyzeBtn");
const buttonText = document.getElementById("buttonText");

const emptyState = document.getElementById("emptyState");
const analysisResult = document.getElementById("analysisResult");


// Menghitung jumlah karakter
commentInput.addEventListener("input", function () {
    document.getElementById("charCount").textContent =
        this.value.length;
});


// Menjalankan analisis komentar
async function analyzeComment() {
    const comment = commentInput.value.trim();

    if (comment.length < 10) {
        alert("Komentar minimal 10 karakter.");
        return;
    }

    if (comment.length > 3000) {
        alert("Komentar maksimal 3000 karakter.");
        return;
    }

    analyzeBtn.disabled = true;
    buttonText.textContent = "Analyzing Evaluation...";

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                comment: comment
            })
        });

        const data = await response.json();

        if (!response.ok || data.success !== true) {
            throw new Error(
                data.error || "Gagal melakukan analisis."
            );
        }

        // Memvalidasi respons backend
        if (
            typeof data.sentiment !== "string" ||
            !Array.isArray(data.problems) ||
            typeof data.summary !== "string" ||
            !Array.isArray(data.recommendations)
        ) {
            throw new Error("Format hasil analisis tidak sesuai.");
        }

        displayResults(data);

    } catch (error) {
        console.error("Analysis Error:", error);
        alert(error.message);

    } finally {
        analyzeBtn.disabled = false;
        buttonText.textContent = "Analyze Evaluation";
    }
}


// Menampilkan hasil analisis
function displayResults(data) {
    const sentimentElement = document.getElementById("sentiment");

    sentimentElement.textContent = data.sentiment;

    sentimentElement.className =
        "sentiment-value " + data.sentiment.toLowerCase();

    const descriptions = {
        "Positif": "Komentar menunjukkan pengalaman pembelajaran yang positif.",
        "Negatif": "Komentar menunjukkan adanya ketidakpuasan atau masalah pembelajaran.",
        "Netral": "Komentar berisi evaluasi yang cenderung informatif dan netral.",
        "Campuran": "Komentar mengandung pengalaman positif dan negatif."
    };

    document.getElementById("sentimentDescription").textContent =
        descriptions[data.sentiment] || "Sentimen berdasarkan hasil analisis AI.";

    // Menampilkan permasalahan
    const problemsContainer = document.getElementById("problems");

    problemsContainer.replaceChildren();

    if (data.problems.length === 0) {
        const message = document.createElement("p");
        message.className = "no-problems";
        message.textContent =
            "Tidak ditemukan permasalahan pembelajaran spesifik dalam komentar.";

        problemsContainer.appendChild(message);

    } else {
        data.problems.forEach(function (problem) {
            const item = document.createElement("div");
            item.className = "problem-item";

            const aspect = document.createElement("strong");
            aspect.textContent = problem.aspect;

            const description = document.createElement("p");
            description.textContent = problem.description;

            item.appendChild(aspect);
            item.appendChild(description);

            problemsContainer.appendChild(item);
        });
    }

    // Menampilkan ringkasan
    document.getElementById("summary").textContent =
        data.summary;

    // Menampilkan rekomendasi
    const recommendationList =
        document.getElementById("recommendations");

    recommendationList.replaceChildren();

    data.recommendations.forEach(function (recommendation) {
        const item = document.createElement("li");
        item.textContent = recommendation;
        recommendationList.appendChild(item);
    });

    // Mengubah tampilan
    emptyState.hidden = true;
    analysisResult.hidden = false;

    analysisResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
