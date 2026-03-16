document.addEventListener("DOMContentLoaded", () => {
  const getLocationBtn = document.getElementById("get-location-btn");
  const statusText = document.getElementById("status-text");
  const resultContainer = document.getElementById("result-container");
  const latitudeEl = document.getElementById("latitude");
  const longitudeEl = document.getElementById("longitude");
  const accuracyEl = document.getElementById("accuracy");

  const timeoutInput = document.getElementById("timeout-input");

  getLocationBtn.addEventListener("click", () => {
    // UIのリセット
    statusText.textContent =
      "取得中... ブラウザの許可ダイアログを確認してください。";
    statusText.className = "";
    resultContainer.classList.add("hidden");
    getLocationBtn.disabled = true;

    if (!navigator.geolocation) {
      handleError({
        message: "お使いのブラウザは位置情報をサポートしていません。",
      });
      return;
    }

    const timeout = parseInt(timeoutInput.value) || 10000;
    const options = {
      enableHighAccuracy: true,
      timeout: timeout,
      maximumAge: 0,
    };

    navigator.geolocation.getCurrentPosition(
      handleSuccess,
      handleError,
      options,
    );
  });

  function handleSuccess(position) {
    const { latitude, longitude, accuracy } = position.coords;

    latitudeEl.textContent = latitude.toFixed(6);
    longitudeEl.textContent = longitude.toFixed(6);
    accuracyEl.textContent = `±${Math.round(accuracy)}m`;

    statusText.textContent = "取得に成功しました";
    statusText.className = "success-text";
    resultContainer.classList.remove("hidden");
    getLocationBtn.disabled = false;
  }

  function handleError(error) {
    let message = "位置情報の取得に失敗しました。";

    switch (error.code) {
      case error.PERMISSION_DENIED:
        message = "位置情報の利用が拒否されました。設定を確認してください。";
        break;
      case error.POSITION_UNAVAILABLE:
        message = "位置情報が利用できません（ネットワークエラーなど）。";
        break;
      case error.TIMEOUT:
        const t = parseInt(timeoutInput.value);
        const displayTime = t < 1000 ? `${t}ms` : `${(t / 1000).toFixed(1)}秒`;
        message = `取得がタイムアウト（${displayTime}）しました。通信環境の良い場所で再度お試しください。`;
        break;
      default:
        if (error.message) message = error.message;
        break;
    }

    statusText.textContent = message;
    statusText.className = "error-text";
    getLocationBtn.disabled = false;
  }
});
