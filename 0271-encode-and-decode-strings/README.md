<h2><a href="https://neetcode.io/problems/string-encode-and-decode/question">271. Encode and Decode Strings</a></h2><h3>Medium</h3><hr><p>Design an algorithm to encode a list of strings to a single string. The encoded string is then decoded back to the original list of strings.</p>

<p>&nbsp;</p>
<p><strong>Example 1:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">["neet","code","love","you"]</span></p>

<p><strong>Output:</strong> <span class="example-io">["neet","code","love","you"]</span></p>
</div>

<p><strong>Example 2:</strong></p>

<div class="example-block">
<p><strong>Input:</strong> <span class="example-io">["we","say",":","yes"]</span></p>

<p><strong>Output:</strong> <span class="example-io">["we","say",":","yes"]</span></p>
</div>

<p>&nbsp;</p>
<p><strong>Constraints:</strong></p>

<ul>
	<li><code>0 &lt;= strs.length &lt; 100</code></li>
	<li><code>0 &lt;= strs[i].length &lt; 200</code></li>
	<li><code>strs[i]</code> contains any possible characters out of 256 valid ASCII characters.</li>
</ul>

<p><strong>Approach:</strong> Prefix each string with its length and a <code>#</code> separator. Decoding reads the length before each separator, then consumes exactly that many characters, so strings can contain any character, including <code>#</code>.</p>
