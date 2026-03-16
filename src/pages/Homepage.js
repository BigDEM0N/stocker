import React from 'react';
import { observer } from 'mobx-react';
import { Button } from 'antd';
import CardSlider from '../components/CardSlider';
import store from '../store';

const Homepage = observer(() => {
    return (
        <div className="homepage">
            <div className="hero-section">
                <h1>Welcome to Stoker</h1>
                <p>Count: {store.count}</p>
                <div className="button-group">
                    <Button onClick={() => store.increment()}>Increment</Button>
                    <Button onClick={() => store.decrement()}>Decrement</Button>
                </div>
            </div>
            <CardSlider />
        </div>
    );
});

export default Homepage;