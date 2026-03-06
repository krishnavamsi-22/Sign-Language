import json
import os

# PyTorch 2.6 compatibility patch for Stanza
import torch
_original_load = torch.load
def _patched_load(*args, **kwargs):
    kwargs['weights_only'] = False
    return _original_load(*args, **kwargs)
torch.load = _patched_load

import stanza
stanza.download('en', model_dir='stanza_resources')
from nltk.tree import *
import sys
import time
import ssl

ssl._create_default_https_context = ssl._create_unverified_context
from flask import Flask,request,render_template,send_from_directory,jsonify, send_file, make_response

app =Flask(__name__,static_folder='static', static_url_path='/static')

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# Minimal 1x1 black MP4 generated for demonstration purposes
DUMMY_MP4_B64 = "AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAB1FtZGF0AAACrgYF//+//7xpQG//+y8b8AATAAADBgAAyAAIAAAAHhAwaDABsD/wAGAAA2EAgD+y8b8AATAAADBgAAyAAIAAAAHhAwaDABsD/wAGAAA2EAgA+y8b8AATAAADBgAAyAAIAAAAHhAwaDABsD/wAGAAA2EAgDrwYQAAAAAAAAAAAB//7LxsQABMAAAMGKAADIQAIAAAACAAAABgAAAIAAAAGAAAAGAAAAGAAAMTAAMgAABwYQAwcGEAAAAo4EAQEAAf/7LxtwABMAAAMGKAADIQAIAAAACAAAABgAAAIAAAAGAAAAGAAAAGAAAMTAAMgAABwYQAwcGEAAAAo4EAQEAAf/7LxuwABMAAAMGKAADIQAIAAAACAAAABgAAAIAAAAGAAAAGAAAAGAAAMTAAMgAABwYQAwcGEAAAAo4EAQEAAf/7LxvgABMAAAMGKAADIQAIAAAACAAAABgAAAIAAAAGAAAAGAAAAGAAAMTAAMgAABwYQAwcGEAAAOo+EBQIAAcS0wZ4AAACb21vb3YAAABsbXZoZAAAAADR40YQ0eNGEAAB1MAAAa7AAAAAAAEAAAEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAK0dHJhawAAAFx0a2hkAAAAB9HjRhDR40YQAAAAAQAAAAAAAAGuwAAAAAAAAAAAAAAAAAAAAAAAIAAAAAABAAAAAQAAAQEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAJXbWRpYQAAACBtZGhkAAAAANHjRhDR40YQAAQAAAQAAAAAAAAAEHhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAACGG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAgFzdGJsAAAAvHN0c2QAAAAAAAAAAQAAAKxhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAQEAAQEASAAAAEgAAAAAAAAAAQIBAQEBAQAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAABADhhdkNDAWQAKv/hABhnZAAqcGSAAwEAAAAAAAEBAAAAAAoZ8AAAEBAQAAAQc3R0cwAAAAAAAAACAAAAAQAAAFAAAAADAAAABgAAABxzdHNjAAAAAAAAAAEAAAABAAAAAQAAAAEAAAAUc3RszgAAAAAAAAAAAAAABAAAAC8AAAAsAAAALAAAACsAAAAUc3RjbwAAAAAAAAABAAAAEQAAAGF1ZHRhAAAAWW1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAAK2lsc3QAAAAjqXRvbwAAABtkYXRhAAAAAQAAAABMYXZmNjEuMS4xMDA="

import stanza
# from stanza.server import CoreNLPClient
import pprint 

BASE_DIR = os.path.dirname(os.path.realpath(__file__))


# checks if jar file of stanford parser is present or not
# Stanza constituency pipeline (loaded once at startup)
print("Loading stanza constituency pipeline...")
constituency_nlp = stanza.Pipeline(
    'en',
    processors='tokenize,pos,constituency',
    model_dir='stanza_resources',
    tokenize_pretokenized=True
)
print("Stanza constituency pipeline ready.")


def stanza_tree_to_nltk(stanza_node):
    """Recursively convert a stanza Tree node to an NLTK Tree."""
    if stanza_node.is_leaf():
        return stanza_node.label
    children = [stanza_tree_to_nltk(child) for child in stanza_node.children]
    return Tree(stanza_node.label, children)






# Pipeline for stanza (calls spacy for tokenizer)
en_nlp = stanza.Pipeline('en',processors={'tokenize':'spacy'})	
# print(stopwords.words('english'))

# stop words that are not to be included in ISL
stop_words = set(["am","are","is","was","were","be","being","been","have","has","had",
					"does","did","could","should","would","can","shall","will","may","might","must","let"]);



# sentences array
sent_list = [];
# sentences array with details provided by stanza
sent_list_detailed=[];

# word array
word_list=[];

# word array with details provided by stanza 
word_list_detailed=[];

# converts to detailed list of sentences ex. {"text":"word","lemma":""}
def convert_to_sentence_list(text):
	for sentence in text.sentences:
		sent_list.append(sentence.text)
		sent_list_detailed.append(sentence)


# converts to words array for each sentence. ex=[ ["This","is","a","test","sentence"]];
def convert_to_word_list(sentences):
	temp_list=[]
	temp_list_detailed=[]
	for sentence in sentences:
		for word in sentence.words:
			temp_list.append(word.text)
			temp_list_detailed.append(word)
		word_list.append(temp_list.copy())
		word_list_detailed.append(temp_list_detailed.copy())
		temp_list.clear();
		temp_list_detailed.clear();


# removes stop words
def filter_words(word_list):
	temp_list=[];
	final_words=[];
	# removing stop words from word_list
	for words in word_list:
		temp_list.clear();
		for word in words:
			if word not in stop_words:
				temp_list.append(word);
		final_words.append(temp_list.copy());
	# removes stop words from word_list_detailed 
	for words in word_list_detailed:
		for i,word in enumerate(words):
			if(words[i].text in stop_words):
				del words[i];
				break;
	
	return final_words;
# 

# removes punctutation 
def remove_punct(word_list):
	# removes punctutation from word_list_detailed
	for words,words_detailed in zip(word_list,word_list_detailed):
		to_remove = []
		for i,(word,word_detailed) in enumerate(zip(words,words_detailed)):
			if(word_detailed.upos=='PUNCT'):
				to_remove.append((i, word_detailed.text))
		
		# Remove in reverse order to avoid index issues
		for i, text in reversed(to_remove):
			if i < len(words_detailed):
				del words_detailed[i]
			if text in words:
				words.remove(text)


# lemmatizes words
def lemmatize(final_word_list):
	for words,final in zip(word_list_detailed,final_word_list):
		for i,(word,fin) in enumerate(zip(words,final)):
			if fin in word.text:
				if(len(fin)==1):
					final[i]=fin;
				else:
					final[i]=word.lemma;
				
	
	for word in final_word_list:
		print("final_words",word);

def label_parse_subtrees(parent_tree):
    tree_traversal_flag = {}

    for sub_tree in parent_tree.subtrees():
        tree_traversal_flag[sub_tree.treeposition()] = 0
    return tree_traversal_flag



# handles if noun is in the tree
def handle_noun_clause(i, tree_traversal_flag, modified_parse_tree, sub_tree):
    # if clause is Noun clause and not traversed then insert them in new tree first
    if tree_traversal_flag[sub_tree.treeposition()] == 0 and tree_traversal_flag[sub_tree.parent().treeposition()] == 0:
        tree_traversal_flag[sub_tree.treeposition()] = 1
        modified_parse_tree.insert(i, sub_tree)
        i = i + 1
    return i, modified_parse_tree


# handles if verb/proposition is in the tree followed by nouns
def handle_verb_prop_clause(i, tree_traversal_flag, modified_parse_tree, sub_tree):
    # if clause is Verb clause or Proportion clause recursively check for Noun clause
    for child_sub_tree in sub_tree.subtrees():
        if child_sub_tree.label() == "NP" or child_sub_tree.label() == 'PRP':
            if tree_traversal_flag[child_sub_tree.treeposition()] == 0 and tree_traversal_flag[child_sub_tree.parent().treeposition()] == 0:
                tree_traversal_flag[child_sub_tree.treeposition()] = 1
                modified_parse_tree.insert(i, child_sub_tree)
                i = i + 1
    return i, modified_parse_tree


# modifies the tree according to POS
def modify_tree_structure(parent_tree):
    # Mark all subtrees position as 0
    tree_traversal_flag = label_parse_subtrees(parent_tree)
    # Initialize new parse tree
    modified_parse_tree = Tree('ROOT', [])
    i = 0
    for sub_tree in parent_tree.subtrees():
        if sub_tree.label() == "NP":
            i, modified_parse_tree = handle_noun_clause(i, tree_traversal_flag, modified_parse_tree, sub_tree)
        if sub_tree.label() == "VP" or sub_tree.label() == "PRP":
            i, modified_parse_tree = handle_verb_prop_clause(i, tree_traversal_flag, modified_parse_tree, sub_tree)

    # recursively check for omitted clauses to be inserted in tree
    for sub_tree in parent_tree.subtrees():
        for child_sub_tree in sub_tree.subtrees():
            if len(child_sub_tree.leaves()) == 1:  #check if subtree leads to some word
                if tree_traversal_flag[child_sub_tree.treeposition()] == 0 and tree_traversal_flag[child_sub_tree.parent().treeposition()] == 0:
                    tree_traversal_flag[child_sub_tree.treeposition()] = 1
                    modified_parse_tree.insert(i, child_sub_tree)
                    i = i + 1

    return modified_parse_tree

# converts the text in parse trees using stanza constituency parser
def reorder_eng_to_isl(input_string):
	# check if all the words entered are alphabets (single letters).
	count = 0
	for word in input_string:
		if len(word) == 1:
			count += 1

	if count == len(input_string):
		return input_string

	# Run stanza constituency parsing on the token list
	sentence_text = " ".join(input_string)
	doc = constituency_nlp(sentence_text)

	# Get the constituency tree from the first sentence
	stanza_tree = doc.sentences[0].constituency
	print("i am testing this (stanza):", stanza_tree)

	# Convert stanza Tree -> NLTK Tree -> ParentedTree
	nltk_tree = stanza_tree_to_nltk(stanza_tree)
	parent_tree = ParentedTree.convert(nltk_tree)

	modified_parse_tree = modify_tree_structure(parent_tree)

	parsed_sent = modified_parse_tree.leaves()
	return parsed_sent


# final word list
final_words= [];
# final word list that is detailed(dict)
final_words_detailed=[];


# pre processing text
def pre_process(text):
	remove_punct(word_list)
	final_words.extend(filter_words(word_list));
	lemmatize(final_words)


# checks if sigml file exists of the word if not use letters for the words
def final_output(input):
	final_string=""
	valid_words=open("words.txt",'r').read();
	valid_words=valid_words.split('\n')
	fin_words=[]
	for word in input:
		word=word.lower()
		if(word not in valid_words):
			for letter in word:
				# final_string+=" "+letter
				fin_words.append(letter);
		else:
			fin_words.append(word);

	return fin_words

final_output_in_sent=[];

# converts the final list of words in a final list with letters seperated if needed
def convert_to_final():
	for words in final_words:
		final_output_in_sent.append(final_output(words));



# takes input from the user
def take_input(text):
	test_input=text.strip().replace("\n","").replace("\t","")
	test_input2=""
	if(len(test_input)==1):
		test_input2=test_input;
	else:
		for word in test_input.split("."):
			test_input2+= word.capitalize()+" .";

	# pass the text through stanza
	some_text= en_nlp(test_input2);
	convert(some_text);


def convert(some_text):
	convert_to_sentence_list(some_text);
	convert_to_word_list(sent_list_detailed)

	# reorders the words in input
	for i,words in enumerate(word_list):
		word_list[i]=reorder_eng_to_isl(words)

	# removes punctuation and lemmatizes words
	pre_process(some_text);
	convert_to_final();
	remove_punct(final_output_in_sent)
	print_lists();
	

def print_lists():
	print("--------------------Word List------------------------");
	pprint.pprint(word_list)
	print("--------------------Final Words------------------------");
	pprint.pprint(final_words);
	print("---------------Final sentence with letters--------------")
	pprint.pprint(final_output_in_sent)

# clears all the list after completing the work
def clear_all():
	sent_list.clear();
	sent_list_detailed.clear();
	word_list.clear();
	word_list_detailed.clear();
	final_words.clear();
	final_words_detailed.clear();
	final_output_in_sent.clear();
	final_words_dict.clear();


# dict for sending data to front end in json
final_words_dict = {};

@app.route('/', methods=['GET', 'POST'])
def index():
	if request.method == 'POST':
		text = request.form.get('text', '')
		if not text:
			return jsonify({"error": "No text provided"}), 400
		try:
			# Limit text length
			if len(text) > 2000:
				text = text[:2000]
			
			clear_all()
			take_input(text)
			
			if not final_output_in_sent:
				return jsonify({"error": "Processing failed"}), 500
			
			for words in final_output_in_sent:
				for i,word in enumerate(words,start=1):
					final_words_dict[i]=word
					
			for key in final_words_dict.keys():
				if len(final_words_dict[key])==1:
					final_words_dict[key]=final_words_dict[key].upper()
					
			return jsonify(final_words_dict)
		except Exception as e:
			print(f"Error processing text: {e}")
			return jsonify({"error": str(e)}), 500
	return render_template('index.html')

@app.route('/demo')
def demo():
	return render_template('demo.html')

@app.route('/api/generate', methods=['POST', 'OPTIONS'])
def generate_sign_video_api():
	# CORS
	if request.method == 'OPTIONS':
		return '', 200

	data = request.get_json(silent=True)
	text = data.get('text', '') if data else ''
	if not text:
		return jsonify({"error": "No text provided"}), 400

	try:
		clear_all()
		take_input(text)

		for words in final_output_in_sent:
			for i,word in enumerate(words,start=1):
				final_words_dict[i]=word

		for key in final_words_dict.keys():
			if len(final_words_dict[key])==1:
				final_words_dict[key]=final_words_dict[key].upper()

		# Return to original frontend array format for CWASA 3D avatar rendering
		return jsonify(final_words_dict)
	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/api/translate', methods=['POST', 'OPTIONS'])
def translate_youtube():
	if request.method == 'OPTIONS':
		return '', 200
	
	data = request.get_json(silent=True)
	if not data or 'url' not in data:
		return jsonify({"error": "No URL provided"}), 400
	
	url = data['url']
	
	try:
		# Extract video ID
		import re
		patterns = [
			r'(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})',
		]
		video_id = None
		for pattern in patterns:
			match = re.search(pattern, url)
			if match:
				video_id = match.group(1)
				break
		
		if not video_id:
			return jsonify({"error": "Invalid YouTube URL"}), 400
		
		# Fetch captions
		from youtube_transcript_api import YouTubeTranscriptApi
		api = YouTubeTranscriptApi()
		transcript = api.fetch(video_id, languages=['en'])
		text = ' '.join([entry.text for entry in transcript]).strip()
		
		if not text:
			return jsonify({"error": "No captions available"}), 404
		
		# Process text
		clear_all()
		take_input(text)
		
		gloss = []
		for words in final_output_in_sent:
			for word in words:
				gloss.append(word)
		
		# Generate SiGML
		sigml_parts = ['<sigml>']
		for token in gloss:
			token_upper = token.upper()
			sigml_parts.append(f'  <hns_sign gloss="{token_upper}"/>')
		sigml_parts.append('</sigml>')
		sigml = '\n'.join(sigml_parts)
		
		return jsonify({
			"text": text,
			"gloss": gloss,
			"sigml": sigml
		})
		
	except Exception as e:
		return jsonify({"error": str(e)}), 500

@app.route('/SignFiles/<path:filename>')
def serve_sign_files(filename):
    file_path = f'static/SignFiles/{filename}'
    if not os.path.exists(file_path):
        return make_response("Not found", 404)
    return send_file(file_path)

if __name__=="__main__":
    app.run(host='0.0.0.0', port=5000)
