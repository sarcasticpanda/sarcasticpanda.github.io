import { RagPipelineFigure, GroundingContract } from './figures';

export function ZeroHallucinationRag() {
  return (
    <>
      <p>
        Buying property is a search problem wrapped in a scheduling problem. You describe what you
        want in plain language (&ldquo;2BHK under 60 lakh near a metro, decent amenities&rdquo;),
        someone translates that into filters, sends you listings, and then the real bottleneck
        begins: coordinating site visits. I wanted to collapse that entire journey — from vague query
        to a confirmed, calendared visit — into one conversation, with <strong>zero</strong> manual
        steps and, just as importantly, <strong>zero hallucinated listings</strong>.
      </p>
      <p>
        The hard constraint I set myself: it had to run on a{' '}
        <strong>100% free stack</strong>. No paid vector DB, no premium API tier. That constraint
        made the design better, not worse.
      </p>

      <h2>Why &ldquo;zero hallucination&rdquo; is the whole game</h2>
      <p>
        For a chatbot that tells jokes, a made-up detail is harmless. For one that tells you a flat
        exists at a price that doesn&apos;t exist, it&apos;s a lawsuit. So the design principle was
        simple: <strong>the model may only speak about listings that are actually in the index.</strong>{' '}
        The LLM is a language layer over retrieved facts — never a source of facts itself. That&apos;s
        the entire promise of RAG, and honoring it strictly is what makes the assistant trustworthy.
      </p>

      <h2>The pipeline</h2>
      <ul>
        <li><strong>Scrape</strong> real listings with BeautifulSoup — price, location, BHK, amenities, images, PDF brochures.</li>
        <li><strong>Chunk</strong> each listing with a recursive splitter and tuned overlap so a flat&apos;s details never get cut in half.</li>
        <li><strong>Embed</strong> the chunks with Sentence Transformers and store the vectors in <strong>FAISS</strong>.</li>
        <li><strong>Retrieve</strong> the top-k semantically matched listings for a query.</li>
        <li><strong>Generate</strong> a grounded answer with the LLM, given only those retrieved chunks.</li>
      </ul>

      <RagPipelineFigure />

      <h2>Retrieval is where the accuracy lives</h2>
      <p>
        People underestimate how much of RAG quality is decided <em>before</em> the LLM is ever
        called. Two things mattered most:
      </p>
      <ul>
        <li>
          <strong>Chunk overlap.</strong> Property listings are dense with numbers. Too small a
          chunk and &ldquo;₹58L&rdquo; ends up in a different chunk than the locality it belongs to;
          retrieval then returns half-truths. A little overlap keeps each fact with its context.
        </li>
        <li>
          <strong>FAISS for the search itself.</strong> It&apos;s free, it&apos;s fast, and for this
          catalog size an exact index returns top-k in milliseconds. No managed service required.
        </li>
      </ul>

      <pre><code>{`# The grounding contract, in spirit
context = faiss_index.search(embed(query), k=5)
if not context:
    return "I don't have a listing that matches that yet."

answer = llm.generate(
    system="Answer ONLY from the listings provided. "
           "If it isn't in the context, say you don't have it.",
    context=context,
    question=query,
)`}</code></pre>

      <p>
        The prompt contract is doing real work here. If retrieval comes back empty, the assistant
        says so instead of inventing a flat. That single guardrail is the difference between a demo
        and something you&apos;d let talk to a real buyer.
      </p>

      <GroundingContract />

      <h2>Talking like a buyer: Hinglish and comparisons</h2>
      <p>
        Real buyers in India don&apos;t query in clean English — they mix Hindi and English mid
        sentence. The Streamlit conversational UI handles Hinglish, and it supports dynamic
        comparison across BHK, budget, location, and amenities, so &ldquo;inme se metro ke paas
        kaunsa best hai?&rdquo; is a first-class query, not an edge case.
      </p>

      <h2>The part I&apos;m proudest of: it books its own visits</h2>
      <p>
        Retrieval answers the search problem. The scheduling problem is solved by letting the agent{' '}
        <em>act</em>. An NLP intent-detection layer watches the conversation, and the moment a buyer
        confirms interest in a specific property, it:
      </p>
      <ul>
        <li>calls the <strong>Google Calendar API</strong> to schedule the site visit, and</li>
        <li>calls the <strong>Gmail API</strong> to dispatch dual confirmations — one to the buyer, one to the broker.</li>
      </ul>
      <p>
        No form, no &ldquo;our team will get back to you.&rdquo; Query to booked visit, entirely
        inside the chat. That closed loop — retrieval you can trust, plus actions that actually
        happen — is the whole point.
      </p>

      <h2>Takeaways</h2>
      <ul>
        <li><strong>Guardrail first, model second.</strong> Deciding what the model is <em>forbidden</em> to say shaped the architecture more than model choice did.</li>
        <li><strong>Free stacks are underrated.</strong> BeautifulSoup + Sentence Transformers + FAISS + a small hosted LLM (I used Groq for fast inference) covered the whole thing.</li>
        <li><strong>An agent that can act beats an agent that can only answer.</strong> The Calendar and Gmail calls turned a nice search demo into an end-to-end product.</li>
      </ul>
    </>
  );
}
