function showPCBProject() {
    const selected = document.getElementById("pcb-project-select").value;
    document.querySelectorAll(".pcb-project").forEach((project) => {
        project.hidden = project.id !== selected;
    });
}

window.addEventListener("DOMContentLoaded", () => {
    const projectId = window.location.hash.slice(1);
    const select = document.getElementById("pcb-project-select");
    if (projectId && select && [...select.options].some((option) => option.value === projectId)) {
        select.value = projectId;
        showPCBProject();
    }
});