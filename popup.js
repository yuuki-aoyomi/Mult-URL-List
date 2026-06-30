const urlList = document.getElementById("urlList");
const copyButton = document.getElementById("copyButton");
const status = document.getElementById("status");

chrome.tabs.query({
    highlighted: true,
    currentWindow: true
  },
  (tabs)=>{
    const urls = tabs
      .map((tab)=> tab.url)
      .filter((url)=> url!== undefined);
    urlList.value = urls.join("\n");
    status.textContent = `${urls.length}件のURLを取得しました`;
  }
);

copyButton.addEventListener("click",async ()=>{
  if (urlList.value === "") {
    status.textContent = "コピーするURLがありません";
    return;
  }

  try{
    await navigator.clipboard.writeText(urlList.value);
    status.textContent = "コピーしました";
  }catch(error){
    status.textContent = "コピーに失敗しました";
  }
});