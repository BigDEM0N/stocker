import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from 'antd';
import './CardSlider.scss';

const { Meta } = Card;

const CardSlider = () => {
    const [cards, setCards] = useState([]);

    useEffect(() => {
        // 示例数据 - 实际项目中可以从API获取
        const sampleCards = [
            {
                id: 1,
                title: '探索无限可能',
                description: '开启你的创意之旅，发现新的灵感来源',
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
                delay: 0
            },
            {
                id: 2,
                title: '技术驱动创新',
                description: '前沿科技与传统工艺的完美融合',
                image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
                delay: 0.2
            },
            {
                id: 3,
                title: '连接美好未来',
                description: '构建更智能、更可持续的数字世界',
                image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
                delay: 0.4
            },
            {
                id: 4,
                title: '创意无限',
                description: '释放想象力，创造非凡体验',
                image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
                delay: 0.6
            }
        ];
        setCards(sampleCards);
    }, []);

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 100,
            scale: 0.8
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: [0.6, -0.05, 0.01, 0.99]
            }
        }
    };

    return (
        <div className="card-slider">
            <h2 className="section-title">精彩内容</h2>
            <div className="cards-container">
                {cards.map((card) => (
                    <motion.div
                        key={card.id}
                        className="card-wrapper"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: card.delay }}
                    >
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt={card.title}
                                    src={card.image}
                                    className="card-image"
                                />
                            }
                            className="custom-card"
                        >
                            <Meta
                                title={card.title}
                                description={card.description}
                            />
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default CardSlider;