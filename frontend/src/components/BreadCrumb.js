import React from "react";
import { Breadcrumb } from "react-bootstrap";

function BreadCrumb({ hrefIn }) {
  const items = [
    { href: "/service", name: "Dictionaries" },
    { href: "/", name: "Antonyms" },
  ];
  return (
    <Breadcrumb>
      {items.map((item) =>
        item.href === hrefIn ? (
          <Breadcrumb.Item active>Data</Breadcrumb.Item>
        ) : (
          <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        )
      )}
    </Breadcrumb>
  );
}

export default BreadCrumb;
