$(function () {
    $(".column").sortable({
        connectWith: ".column",

        receive: function (event, ui) {

            if ($(this).attr("id") === "done") {

                if (ui.item.find(".completed-msg").length === 0) {

                    ui.item.css({
                        background: "#d4edda",
                        border: "2px solid green"
                    });

                    ui.item.append(
                        "<div class='completed-msg'>🎉 Task Completed! 🎉</div>"
                    );

                    $("#celebration")
                        .fadeIn(500)
                        .delay(2000)
                        .fadeOut(500);
                }
            }
        }
    }).disableSelection();
});

function addTask() {

    let taskName =  document.getElementById("taskName").value;
    let priority = document.getElementById("priority").value;
    let deadline = document.getElementById("deadline").value;

    if (taskName === "") {
        alert("Please enter task name");
        return;
    }

    let task = document.createElement("div");
    task.className = "task " + priority;

    let timerId = "timer" + Date.now();

    task.innerHTML =
        "<b>" + taskName + "</b><br>" +
        "Priority: " + priority.toUpperCase() +
        "<div class='timer' id='" + timerId + "'></div>";

    document.getElementById("todo").appendChild(task);

    if (deadline !== "") {
        startTimer(deadline, timerId);
    }
}

function startTimer(deadline, timerId) {

    let countDownDate = new Date(deadline).getTime();

    let x = setInterval(function () {

        let now = new Date().getTime();
        let distance = countDownDate - now;

        if (distance < 0) {
            document.getElementById(timerId).innerHTML =
                "⚠ Deadline Passed";
            clearInterval(x);
            return;
        }

        let days =
            Math.floor(distance / (1000 * 60 * 60 * 24));

        let hours =
            Math.floor((distance % (1000 * 60 * 60 * 24))
                / (1000 * 60 * 60));

        let minutes =
            Math.floor((distance % (1000 * 60 * 60))
                / (1000 * 60));

        let seconds =
            Math.floor((distance % (1000 * 60))
                / 1000);

        document.getElementById(timerId).innerHTML =
            "⏳ " + days + "d " +
            hours + "h " +
            minutes + "m " +
            seconds + "s left";

    }, 1000);
}