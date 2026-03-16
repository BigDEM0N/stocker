import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// 懒加载页面组件以优化性能
const Homepage = lazy(() => import('../pages/Homepage'));

// Loading 组件
const LoadingSpinner = () => (
    <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem',
        color: '#666'
    }}>
        加载中...
    </div>
);

const AppRoutes = () => {
    return (
        <Suspense fallback={<LoadingSpinner />}>
            <Routes>
                <Route path="/" element={<Homepage />} />
                {/* 未来可以在这里添加更多路由 */}
                {/* <Route path="/about" element={<About />} /> */}
                {/* <Route path="/contact" element={<Contact />} /> */}
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;