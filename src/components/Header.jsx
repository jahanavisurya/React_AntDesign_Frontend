import React from 'react';
import { Layout } from 'antd';

const { Header } = Layout;

export default function HeaderBar(){
  return (
    <Header className="app-header">
      <div className="header-inner">
        <div className="brand">Assignment 2 — Ant Design Demo</div>
        <div style={{ color: '#bfbfbf' }}>React · Ant Design · Fake Store API</div>
      </div>
    </Header>
  );
}
