import React from "react";
import { Col, Form } from "react-bootstrap";

function DetailingExtraRow({
  extras,
  handleServiceExtraChange,
  selectedExtraId,
  readOnly,
  onExtraChange,
  selectedExtras,
  showDelButton,
  onDelete
}) {
  const filteredExtras = extras.filter(extra => !selectedExtras.includes(extra._id));
  const selectedExtraName = extras.find(
    (s) => s._id === selectedExtraId
  )?.name;
  const handleOnChange = (event) => {
    const selectedOption = event.target.options[event.target.selectedIndex];
    const id = selectedOption.value;
    const name = selectedOption.getAttribute('data-name');
    const price = selectedOption.getAttribute('data-price');
    handleServiceExtraChange(id);
    onExtraChange({id, name, price});
  };
  const handleDelete = (id) => {
    onDelete(id);
  };
  return (
    <>
      <Col md={6} className="mt-3">
        <Form.Select onChange={handleOnChange} value={selectedExtraId}>
          {selectedExtraId ? (
            <option value={selectedExtraId}>{selectedExtraName}</option>
          ) : (
            <option value="">Select a service extra</option>
          )}
          {filteredExtras.map((s) => (
            <option key={s._id} value={s._id} data-name={s.name} data-price={s.price}>
              {s.name}
            </option>
          ))}
        </Form.Select>
      </Col>
      <Col md={4} className="mt-3">
        <Form.Control
          placeholder="Price"
          defaultValue={
            selectedExtraId
              ? extras.find((s) => s._id === selectedExtraId)?.price
              : ""
          }
          readOnly={readOnly}
        />
      </Col>
      {showDelButton === true ? <Col md={1} className="mt-3">
        <span className="fa fa-trash" onClick={() => handleDelete(selectedExtraId ? selectedExtraId : '')}></span>
      </Col> : ''
      }
    </>
  );
}

export default DetailingExtraRow;
