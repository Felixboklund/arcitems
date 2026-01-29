let items = [];

fetch("./items.json")
  .then(res => {
    if (!res.ok) {
      throw new Error("Failed to load items.json");
    }
    return res.json();
  })
  .then(data => {
    items = data.items ?? data;
    console.log("Items loaded:", items.length);
  })
  .catch(err => {
    console.error(err);
  });
