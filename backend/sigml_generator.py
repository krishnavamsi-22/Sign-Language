def generate_sigml(gloss):
    """Generate SiGML XML from gloss tokens"""
    sigml_parts = ['<sigml>']
    
    for token in gloss:
        # Uppercase for display
        token_upper = token.upper()
        sigml_parts.append(f'  <hns_sign gloss="{token_upper}"/>')
    
    sigml_parts.append('</sigml>')
    return '\n'.join(sigml_parts)
