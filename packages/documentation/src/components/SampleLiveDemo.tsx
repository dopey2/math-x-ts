import React from 'react';
import introJs from 'intro.js';
import { parse } from '@math-x-ts/expressions';
import { parse as parseV2 } from '@math-x-ts/expressions-v2';
import ExpressionSolver from './ExpressionSolver/ExpressionSolver';
import LiveDemoTopBar from './LiveDemoTopBar/LiveDemoTopBar';
import 'intro.js/introjs.css';


const expressionList = [
    '1 + 2',
    '1 + 2 * 3',
    '-5 + 10',
    '(1 + 2) * 3',
    '1 + 2 - (-3)',
    '5 + ( 2 * ( 1 + 3))',
    '6 / 3',
    '6 / 3 + 4',
    '7 / 3 + 4',
    '8 / 3 * 4',
    '8 / {3 * 4}',
    '5 / 3 + 3 / 4',
    '7 / 2 * 3 / 8',
    '5 / 2 : 3 / 8',
    '{5 + 5} / {7 - 2}',
    '3^2',
    '3^2 + 2',
    '3^{2 + 2}',
    '{ (20 + 16) - 2^{6 - 4}} / { (7 - 8) * (-2)} + 3'
];

// Expressions with an unknown, for the v2 engine only
const polynomialList = [
    '2x + 3x',
    '2 + 3x + x^2 + x',
    '3x * 2x',
    '2 * (x + 3)',
    '3 * (x + 2) - 2 * (x - 1)',
    '(x + 2) * (x + 3)',
    '(x - 3)^2',
    '(x + 1)^3'
];

export default class SampleLiveDemo extends React.PureComponent {

    state = {
        expression: expressionList[0],
        selectedOutput: 0,
        engine: 'v2',
    };

    EXPRESSION_SOLVER: ExpressionSolver | null = null;


    onClickNext = () => {
        this.EXPRESSION_SOLVER && this.EXPRESSION_SOLVER.solveNext();
    };

    onClickSolveAll = () => {
        this.EXPRESSION_SOLVER && this.EXPRESSION_SOLVER.solveAll();
    };

    onExpressionChange = (expression) => {
        this.setState({ expression });
    };

    onEngineChange = (engine) => {
        this.setState({ engine });
    };

    onSelectedOutputChange = (tab) => {
        this.setState({ selectedOutput: tab });
    };

    getMathNodeFromExpression = () => {
        let mathNode = null;

        try {
            mathNode = this.state.engine === 'v2' ? parseV2(this.state.expression) : parse(this.state.expression);
        } catch (err) {}

        return mathNode;
    };

    componentDidMount() {

        if(window.localStorage.getItem("demo")) {
            return;
        }

        introJs().setOptions({
            steps: [{
                title: 'Welcome to math-x-ts',
                intro: 'A quick tour of the live demo page.',
            },
            {
                element: document.querySelector('#live-demo-input'),
                intro: 'Type your math expression here.',
            },
            {
                element: document.querySelector('#live-demo-sample'),
                intro: 'Or pick an expression from the sample list.',
            },
            {
                element: document.querySelector('#live-demo-next'),
                intro: 'Call the .next() method, to simplify the expression.',
            },
            {
                element: document.querySelector('#live-demo-solve-all'),
                intro: 'Or call .solveAll() method, to get all the steps.',
            },
            {
                element: document.querySelector('#live-demo-output-type'),
                intro: 'You can change how nodes are rendered here.',
            }
            ],
        }).start();

        window.localStorage.setItem("demo", "true");
    }


    render() {

        const mathNode = this.getMathNodeFromExpression();

        return (
            <div>
                <LiveDemoTopBar
                    items={this.state.engine === 'v2' ? [...expressionList, ...polynomialList] : expressionList}
                    engine={this.state.engine}
                    onEngineChange={this.onEngineChange}
                    value={this.state.expression}
                    onChange={this.onExpressionChange}
                    onClickNext={this.onClickNext}
                    onClickSolveAll={this.onClickSolveAll}
                />

                {mathNode ? (
                    <ExpressionSolver
                        ref={(ref) => this.EXPRESSION_SOLVER = ref }
                        key={`${this.state.engine}:${this.state.expression}`}
                        engine={this.state.engine}
                        expression={mathNode}
                        onSelectedOutputChange={this.onSelectedOutputChange}
                        selectedOutput={this.state.selectedOutput}
                    />
                ) : (
                    <div style={{ marginTop: 20, color: 'red' }}>Error</div>
                )}
            </div>

        );
    }
}
