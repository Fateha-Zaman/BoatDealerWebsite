const urlParams = new URLSearchParams(window.location.search);

const selectedBoat = urlParams.get("boat");

if (selectedBoat) {
    document.getElementById("boat").value = selectedBoat;
}
