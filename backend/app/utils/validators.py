def require_fields(data, required_fields):
    missing_fields = [field for field in required_fields if field not in data]
    return missing_fields
