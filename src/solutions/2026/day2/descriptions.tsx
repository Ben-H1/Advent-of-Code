import Code from '@components/text/Code';
import CodeBlock from '@components/text/CodeBlock';
import Glow from '@components/text/Glow';
import Hidden from '@components/text/Hidden';
import List from '@components/text/List';

export const part1Description = (<>
    <p>You ride the train to its first stop: a large farm surrounded by fields. The Elves explain that you're not actually here for anything the farm grows; apparently, this farm also collects <Glow>thunder</Glow> from passing storms. This explains the surprisingly rumbly crates being loaded onto the train.</p><br />
    <p>In an attempt to distance yourself from the noise, you take a walk and explore some of the farm. After a few minutes, you come across some Elves tinkering with an interesting-looking <Glow>robot</Glow>.</p><br />
    <p>From a brief conversation, you learn that the robot's job is to follow a long series of colorful <Glow>waypoints</Glow>, automatically watering, fertilizing, and weeding as it travels. The Elves are trying to figure out <Glow>how far</Glow> the robot's current program will take it.</p><br />
    <p>The waypoints appear in a repeating pattern of six colors: <Glow>red</Glow> (<Code>r</Code>), <Glow>orange</Glow> (<Code>o</Code>), <Glow>yellow</Glow> (<Code>y</Code>), <Glow>green</Glow> (<Code>g</Code>), <Glow>blue</Glow> (<Code>b</Code>), and <Glow>violet</Glow> (<Code>v</Code>). The robot starts at a <Glow>red</Glow> waypoint. So, the first few waypoints look like this:</p><br />
    <CodeBlock>roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv...</CodeBlock><br />
    <p>The robot has a <Glow>program</Glow> (your puzzle input) which tells it which color of waypoint to go to next. The robot always goes to the very next waypoint of the indicated color. So, if the robot were at a <Glow>red</Glow> waypoint, an instruction of <Code>o</Code> would cause it to travel a distance of <Code>1</Code> (to the waypoint directly in front of it), while an instruction of <Code>r</Code> would cause it to travel a distance of <Code>6</Code> before it found the next <Glow>red</Glow> waypoint.</p><br />
    <p>For example, using <Code>^</Code> to mark the robot's current position, suppose the robot had a program of <Code>obbvb</Code>:</p><br />
    <CodeBlock>
        roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv<br />
        ^ initial robot position<br />
        <br />
        roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv<br />
        {' ^ robot travels distance 1 to next orange waypoint'}<br />
        <br />
        roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv<br />
        {'    ^ robot travels distance 3 to next blue waypoint'}<br />
        <br />
        roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv<br />
        {'          ^ robot travels distance 6 to next blue waypoint'}<br />
        <br />
        roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv<br />
        {'           ^ robot travels distance 1 to next violet waypoint'}<br />
        <br />
        roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv<br />
        {'                ^ robot travels distance 5 to next blue waypoint'}
    </CodeBlock><br />
    <p>After these instructions, the robot has traveled a total distance of <Code><Glow>16</Glow></Code>.</p><br />
    <p>Here are a few more examples:</p><br />
    <List>
        <li>A robot with program <Code>roygbv</Code> would travel a total distance of <Code><Glow>11</Glow></Code>.</li>
        <li>A robot with program <Code>vbgyor</Code> would travel a total distance of <Code><Glow>30</Glow></Code>.</li>
        <li>A robot with program <Hidden content='For some reason, this turns out to be a very bouncy robot.'><Code>vvvvvv</Code></Hidden> would travel a total distance of <Code><Glow>35</Glow></Code>.</li>
    </List><br />
    <p>However, the robot's actual program is much longer. <Glow>Starting at a red waypoint, what distance would the program cause the robot to travel?</Glow></p>
</>);

export const part2Description = (<>
    <p>Unfortunately, you've confirmed the Elves' suspicions: this program simply <Glow>won't take the robot far enough</Glow>.</p><br />
    <p>The Elves would just give the robot a longer program, but some of the keys on their keyboard are broken, so they can't type the letters they need. The only thing they can do is <Glow>rearrange the colors in the existing program</Glow>.</p><br />
    <p>However, they do know a trick for making the robot travel long distances. Whenever the robot is about to move, it should always get the instruction that would <Glow>cause it to move the furthest</Glow>. So, if the robot is at an <Glow>orange</Glow> waypoint, it would be best if the robot's next instruction were <Code>o</Code> (for distance 6); if there aren't any <Code>o</Code> instructions left, the next-best instruction would be <Code>r</Code> (for distance 5), and so on.</p><br />
    <p>So, your job is to rearrange the colors in the robot's program so that each color causes the robot to move as far as possible. For example, suppose the robot had an initial program of <Code>rybryb</Code>:</p><br />
    <List>
        <li>The robot starts at a <Glow>red</Glow> waypoint.</li>
        <li>The first instruction in the rearranged program could be <Code>r</Code> (distance 6), <Code>y</Code> (distance 2), or <Code>b</Code> (distance 4), so the first instruction should be <Code>r</Code>.</li>
        <li>The next instruction could again be <Code>r</Code> (distance 6), <Code>y</Code> (distance 2), or <Code>b</Code> (distance 4), so the next instruction should be <Code>r</Code>.</li>
        <li>Next, there are no more <Code>r</Code> instructions left to use; the options are <Code>y</Code> (distance 2) or <Code>b</Code> (distance 4). So, the next instruction should be <Code>b</Code>.</li>
        <li>Now, the options are <Code>b</Code> (distance 6) or <Code>y</Code> (distance 4), so the next instruction should again be <Code>b</Code>.</li>
        <li>Finally, the only instructions left are all <Code>y</Code>, so the last two instructions will both be <Code>y</Code> (distance 4, then distance 6).</li>
    </List><br />
    <p>So, the program <Code>rybryb</Code> could be rearranged into <Code>rrbbyy</Code>, giving a total distance of <Code><Glow>32</Glow></Code>.</p><br />
    <p>Here are a few more examples:</p><br />
    <List>
        <li>The program <Code>vrvbvg</Code> could be rearranged into <Code>rvvvbg</Code>, a total distance of <Code><Glow>33</Glow></Code>.</li>
        <li>The program <Code>groovyyoyo</Code> could be rearranged for a total distance of <Code><Glow>55</Glow></Code>.</li>
        <li>The program <Code>roygbvroygbvroygbv</Code> could be rearranged for a total distance of <Code><Glow>103</Glow></Code>.</li>
    </List><br />
    <p>Use the Elves' trick to rearrange the instructions in the program. Starting at a red waypoint, <Glow>what distance would the rearranged program cause the robot to travel?</Glow></p>
</>);
