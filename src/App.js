import React, { useEffect, useState } from 'react';
import { Layout, Row, Col, Input, Button, Space, Spin, message } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import axios from 'axios';
import HeaderBar from './components/Header';
import ProductCard from './components/ProductCard';
import AddProductModal from './components/AddProductModal';

const { Content } = Layout;
const { Search } = Input;

export default function App() {
  const [products, setProducts] = useState([]);
  const [visibleModal, setVisibleModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('https://fakestoreapi.com/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      message.error('Failed to fetch products. Check your network or API URL.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = (newProduct) => {
    // For assignment: we only update local state (no backend save)
    setProducts(prev => [ { id: Date.now(), ...newProduct }, ...prev ]);
    setVisibleModal(false);
    message.success('Product added (local only)');
  };

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Layout>
      <HeaderBar />
      <Content style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
        <Space style={{ width: '100%', marginBottom: 16 }} direction="vertical">
          <Row justify="space-between" gutter={[16,16]}>
            <Col xs={24} sm={12}>
              <Search
                placeholder="Search products"
                enterButton
                onSearch={value => setQuery(value)}
                onChange={e => setQuery(e.target.value)}
                allowClear
              />
            </Col>
            <Col>
              <Space>
                <Button icon={<ReloadOutlined />} onClick={fetchProducts}>Reload</Button>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisibleModal(true)}>
                  Add Product
                </Button>
              </Space>
            </Col>
          </Row>
        </Space>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
          </div>
        ) : (
          <Row gutter={[16,16]}>
            {filtered.map(product => (
              <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        )}

        <AddProductModal
          visible={visibleModal}
          onCancel={() => setVisibleModal(false)}
          onAdd={handleAddProduct}
        />
      </Content>
    </Layout>
  );
}
