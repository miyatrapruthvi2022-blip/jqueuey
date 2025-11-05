$(document).ready(function () {
    $("#btn").click(function () {
        let num = parseInt($("#txt").val());
        if (isNaN(num)||num < 1) 
		{
            alert("Enter a valid number greater than 0.");
            return;
        }
		else
		{let table = "";
        for (let i = 1; i <= 10; i++) {
            table += `${num} x ${i} = ${num * i} <br>`;
        }
        $("#r").html(table);
		}
    });
});
