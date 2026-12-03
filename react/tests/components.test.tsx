import React from "react";
import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Button,
  CouponCard,
  Header,
  TabBar,
  Banner,
  ListRow,
} from "../src/components.js";
import { Icon } from "../src/Icon.js";
test("all button combinations preserve disabled semantics", () => {
  for (const variant of ["primary", "secondary", "tertiary"] as const)
    for (const size of ["large", "small"] as const)
      for (const state of ["default", "disabled"] as const) {
        const html = renderToStaticMarkup(
          <Button
            label={'保存 <&"'}
            variant={variant}
            size={size}
            state={state}
          />
        );
        assert.equal(html.includes('disabled=""'), state === "disabled");
        assert.ok(html.includes("&lt;&amp;"));
      }
});
test("unavailable coupon disables its action", () => {
  const html = renderToStaticMarkup(
    <CouponCard
      amount="¥1,000"
      title="割引"
      condition="条件"
      expiry="期限"
      state="unavailable"
    />
  );
  assert.match(html, /disabled=""/);
  assert.match(html, /使えません/);
});
test("nested custom components and hidden chevron are respected", () => {
  assert.match(
    renderToStaticMarkup(
      <Header title="設定" leadingIcon={<span>custom</span>} />
    ),
    /custom/
  );
  assert.doesNotMatch(
    renderToStaticMarkup(
      <ListRow label="項目" value="値" showChevron={false} />
    ),
    /<svg/
  );
});
test("tab semantics, banner and icon variants render", () => {
  const html = renderToStaticMarkup(<TabBar />);
  assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
  assert.match(
    renderToStaticMarkup(<Banner title="注意" body="本文" type="warning" />),
    /warning/
  );
  for (const name of [
    "close",
    "back",
    "chevron",
    "more",
    "heart",
    "comment",
    "home",
    "camera",
    "work",
    "wallet",
    "coupon",
    "arrow",
  ] as const)
    assert.match(renderToStaticMarkup(<Icon name={name} />), /<path/);
});
