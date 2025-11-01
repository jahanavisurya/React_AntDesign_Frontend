import React from 'react';
import { Card, Button, Modal, Rate } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';

export default function ProductCard({ product }) {
  const showDetails = () => {
    Modal.info({
      title: product.title,
      content: (
        <div>
          <img src={product.image} alt={product.title} style={{ width: 120, float:'left', marginRight:12 }} />
          <p>{product.description}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <div style={{ clear: 'both' }} />
        </div>
      ),
      width: 600
    });
  };

  return (
    <Card
      hoverable
      cover={<div style={{ height:200, display:'flex', alignItems:'center', justifyContent:'center', padding:12 }}><img src={product.image} alt={product.title} style={{ maxHeight: '100%', maxWidth:'100%' }} /></div>}
      actions={[
        <Button type="link" onClick={showDetails} key="details">Details</Button>,
        <Button type="primary" icon={<ShoppingCartOutlined />} key="add">Add</Button>
      ]}
    >
      <Card.Meta title={product.title} description={<div><div style={{ fontWeight:700 }}>${product.price}</div><div style={{ marginTop:8 }}><Rate disabled defaultValue={Math.round(product.rating?.rate || 4)} /></div></div>} />
    </Card>
  );
}
