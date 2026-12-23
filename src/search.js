/*
SPDX-FileCopyrightText: 2026 The Inkdex maintainers

SPDX-License-Identifier: AGPL-3.0-or-later
*/

const input = document.querySelector("input[name=q]");
const items = document.querySelectorAll(".titles > li");
const noResults = document.querySelector(".no-results");

input.value = new URLSearchParams(location.search).get("q") ?? "";

const query = input.value.trim().toLowerCase();
let results = 0;

for (const item of items) {
  item.hidden = !item.textContent.toLowerCase().includes(query);
  if (!item.hidden) results++;
}
noResults.hidden = results > 0;
