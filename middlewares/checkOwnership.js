const mongoose=require("mongoose");

module.exports = (Model, ownerField) => {
    return async (req, res, next) => {
        try{
            const id = req.params.id;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                return res.status(400).json({ message: "Invalid id" });
            }

            const resource = await Model.findById(id);

            if (!resource) {
                return res.status(404).json({ message: "Resource not found" });
            }

            // ensure ownerField exists on the resource
            const owner = resource[ownerField];

            if (!owner) {
                return res.status(403).json({ message: "Ownership cannot be verified" });
            }

            // allow admins to bypass ownership check
            if (req.user && req.user.role === "admin") {
                req.resource = resource;
                return next();
            }

            if (!req.user || owner.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: "Forbidden" });
            }

            req.resource = resource;
            next();
        }
        catch(err){
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
}
