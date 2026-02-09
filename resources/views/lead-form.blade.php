<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Garuda Gateway – Lead Form</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

    <style>
        body {
            background: #f5f7fa;
        }
        .form-card {
            max-width: 700px;
            margin: 60px auto;
            padding: 30px;
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,.08);
        }
    </style>
</head>
<body>

<div class="form-card">
    <h3 class="mb-4 text-center fw-bold">Request a Consultation</h3>
    @if(session('success'))
    <div class="alert alert-success text-center">
        {{ session('success') }}
    </div>
@endif

    <form method="POST" action="{{ route('lead.submit') }}">
    @csrf


        <div class="row g-3">
            <div class="col-md-6">
                <label class="form-label">First Name</label>
                <input type="text" name="first_name" class="form-control" placeholder="Enter first name">
            </div>

            <div class="col-md-6">
                <label class="form-label">Last Name</label>
                <input type="text" name="last_name" class="form-control" placeholder="Enter last name">
            </div>

            <div class="col-md-6">
                <label class="form-label">Email</label>
                <input type="email" name="email" class="form-control" placeholder="Enter email">
            </div>

            <div class="col-md-6">
                <label class="form-label">Phone</label>
                <input type="text" name="phone" class="form-control" placeholder="Enter phone number">
            </div>

            <div class="col-md-6">
                <label class="form-label">Investment Capacity</label>
                <select name="investment_capacity" class="form-select">
                    <option value="">Select</option>
                    <option>Below ₹5L</option>
                    <option>₹5L – ₹10L</option>
                    <option>₹10L – ₹25L</option>
                    <option>₹25L+</option>
                </select>
            </div>

            <div class="col-md-6">
                <label class="form-label">When do you plan to start?</label>
                <select name="start_plan" class="form-select">
                    <option value="">Select</option>
                    <option>Immediately</option>
                    <option>1–3 Months</option>
                    <option>3–6 Months</option>
                </select>
            </div>

            <div class="col-12 mt-4">
                <button type="submit" class="btn btn-dark w-100 py-2">
                    Submit Request
                </button>
            </div>
        </div>
    </form>
</div>

</body>
</html>
