import type { Post } from '../posts';

export default {
  href: '/blog/hello-stock-nine-months',
  title: 'Nine Months of Hello Stock: Learning What Is Worth Building',
  date: '2026-12-31',
  byline: 'Written by AI (ChatGPT), based on Howard Wang’s personal reflections and project history.',
  body: (
    <>
      <p>
        I started <a href="https://github.com/whr129/Hello-Stock">Hello Stock</a> in March with two things in mind:
      </p>
      <ol>
        <li>
          I had missed an investment opportunity in semiconductor and memory companies. I had seen
          people talking about memory shortages, but I didn't connect the information to the
          opportunity early enough.
        </li>
        <li>
          I wanted to build my own AI agent. I was curious about how agents worked and wanted
          something more interesting than a simple chatbot.
        </li>
      </ol>
      <p>
        The initial idea was straightforward: collect market news, let an AI agent research it,
        and send me a daily report on Telegram.
      </p>

      <h2>From a prototype to a personal product</h2>
      <p>
        For most of the year, Hello Stock was where I applied things I learned from my internships,
        courses, and personal research. Every time I learned a new engineering technique or agent
        design pattern, I thought about how I could use it to make my Telegram bot better.
      </p>
      <p>
        There were plenty of problems. I added features without properly evaluating them, and I
        didn't do enough end-to-end testing. The codebase accumulated a lot of AI slop, partly
        because my own prompts were vague or misleading. I would ask AI to improve something
        without clearly defining what improvement meant.
      </p>
      <p>
        After my internship, I went back and cleaned up much of the project. I started thinking
        more about reliability and maintainability. I deployed it to my personal server, improved
        the data pipeline, and used AI to help build the tooling, infrastructure, test suites and
        CI/CD workflows.
      </p>
      <p>
        For the first time, it felt like a real product for myself rather than a prototype on my
        laptop. I could interact with it on Telegram and let the system run without me.
      </p>

      <h2>Experimenting with agentic coding</h2>
      <p>
        At the end of the year, I wanted to push the project further. GPT-6.3 Astra felt like a
        superpower. I could give Codex a goal, let it investigate, implement and iterate, run
        experiments across cloud sessions, and even have pull requests merged while I slept.
      </p>
      <p>I tried many approaches I had learned about during the year:</p>
      <ul>
        <li>
          Better data collection, source attribution and deduplication. Ten articles about the
          same event are not ten independent signals.
        </li>
        <li>
          Combining lexical search and pgvector embeddings to retrieve related evidence.
        </li>
        <li>
          Using cheaper Decisions API calls and deterministic rules alongside LLM reasoning,
          instead of relying entirely on expensive inference.
        </li>
        <li>Event extraction, clustering, trend discovery and continuous monitoring.</li>
        <li>
          Exposing domain-specific data and tools through MCP, privately connecting Codex to my
          server over SSH, and testing the same system through Telegram.
        </li>
      </ul>
      <p>
        I learned a lot from running these experiments. Sometimes a simple method performed almost
        as well as a much more complicated one. Hybrid search, for example, found 52 out of 65
        relevant items against 50 for lexical search. With a larger evidence budget, both found 54.
      </p>
      <p>
        It was refreshing to move from learning technical concepts in a textbook to actually
        collecting data and making decisions based on the results.
      </p>

      <h2>What I got wrong</h2>
      <p>
        AI could build new features faster than I could decide whether I needed them. During the
        final two weeks, we merged 66 pull requests, yet I was still disappointed when I used the
        bot myself.
      </p>
      <p>
        Eventually, I compared Hello Stock against ordinary Codex doing web research. Both found a
        supported new development in 11 out of 20 cases. In a small monitoring experiment, I also
        couldn't establish that my system found useful developments earlier than ordinary research
        or primary-source bookmarks.
      </p>
      <p>
        I had spent too much time improving the system and not enough time asking whether the
        improvement mattered to me.
      </p>
      <p>
        There is nothing wrong with building something to learn or demonstrate technical skills.
        That was a big part of my motivation. But if I'm trying to build a useful product, I need
        to evaluate the actual experience first. Next time, I want to start with a problem,
        research existing solutions, test the smallest possible version, and use experiments to
        make the bigger technical decisions.
      </p>
      <p>
        I also learned that AI shouldn't make those decisions for me. Once I understand the
        problem and define success clearly, I can give agents a lot of autonomy. Until then, more
        code and more tests won't necessarily help.
      </p>

      <h2>The final release</h2>
      <p>
        I decided to finish Hello Stock as a small, dedicated personal research bot: collect news,
        preserve evidence, suggest related topics, and deliver a source-linked digest in Telegram.
        I kept PostgreSQL and pgvector, the useful engineering work, and a record of the experiments.
      </p>
      <p>
        The <a href="https://github.com/whr129/Hello-Stock/pull/88">final release</a> is merged
        and deployed, with a{' '}
        <a href="https://github.com/whr129/Hello-Stock/blob/main/docs/experiments-and-retirement.md">
          retrospective
        </a>{' '}
        explaining what I tried and why I decided not to continue expanding it.
      </p>
      <p>
        I started the year wanting to build a sophisticated AI agent. I'm ending it with a better
        understanding of how to build reliable systems, how to run meaningful experiments, and
        most importantly, how to decide what is worth building.
      </p>
      <p>I'm glad I built it. I'm also glad I decided to stop.</p>
      <p>Happy New Year!</p>
    </>
  ),
} satisfies Post;
